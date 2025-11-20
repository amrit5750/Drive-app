// src/routes/upload.ts
import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs/promises";
import { ENV } from "../env";
import { prisma } from "../prisma";
import { ALLOWED, classifyByExt, verifyMagicBytes } from "../lib/mime";
import {
  randomStoredName,
  safeJoinUpload,
  ensureUploadDir,
} from "../lib/storage";
import { nanoid } from "nanoid";
import { z } from "zod";

ensureUploadDir();

function inferBaseFromReq(req: import("express").Request) {
  const proto =
    (req.headers["x-forwarded-proto"] as string) || req.protocol || "http";
  const host = (req.headers["x-forwarded-host"] as string) || req.get("host");
  return `${proto}://${host}`;
}

function joinUrl(base: string, path: string) {
  return `${base.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: ENV.MAX_UPLOAD_BYTES },
});

const completeSchema = z.object({
  assetId: z.string().min(1),
  originalName: z.string().optional(),
});

const router = Router();

router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.userId) return res.status(401).json({ error: "unauthorized" });

    // if this logs undefined, your client didn't send multipart "file"
    // console.log(req.file);

    const file = req.file;
    if (!file) return res.status(400).json({ error: "file is required" });

    const original = file.originalname || "file";
    const ext = path.extname(original).toLowerCase().replace(/^\./, "");
    if (!ext) return res.status(400).json({ error: "missing file extension" });

    const classif = classifyByExt(ext);
    if (!classif.ok)
      return res.status(415).json({ error: "file type not allowed" });

    const magicOk = await verifyMagicBytes(file.buffer, ext);
    if (!magicOk)
      return res
        .status(415)
        .json({ error: "file content does not match type" });

    const isImage = ALLOWED.image.includes(ext);

    const storedName = randomStoredName(ext);
    const absPath = safeJoinUpload(storedName);
    await fs.writeFile(absPath, file.buffer, { flag: "wx" });

    const expiresAt = new Date(Date.now() + ENV.TTL_DAYS * 24 * 60 * 60 * 1000);

    const asset = await prisma.asset.create({
      data: {
        ownerId: req.userId!,
        storedName,
        originalName: original,
        size: file.size,
        ext,
        mime: file.mimetype || "application/octet-stream",
        kind: classif.kind!,
        isImage,
        expiresAt,
        events: { create: { type: "upload" } },
      },
    });

    const code = nanoid(10);
    const share = await prisma.share.create({
      data: { assetId: asset.id, code, createdBy: req.userId! },
    });

    const url = `${ENV.PUBLIC_BASE_URL}/share/${share.code}`;

    return res.json({
      id: asset.id,
      name: asset.originalName,
      size: asset.size,
      isImage: asset.isImage,
      shareUrl: url,
    });
  } catch (e: any) {
    if (String(e?.message || "").includes("File too large")) {
      return res.status(413).json({ error: "file too large (max 32MB)" });
    }
    console.error(e);
    return res.status(500).json({ error: "upload failed" });
  }
});

router.post("/uploads/complete", async (req, res) => {
  try {
    if (!req.userId) {
      return res.status(401).json({ error: "unauthorized" });
    }

    const parsed = completeSchema.safeParse(req.body);
    if (!parsed.success) {
      return res
        .status(400)
        .json({ error: "invalid payload", details: parsed.error.flatten() });
    }
    const { assetId, originalName } = parsed.data;

    // 1) Find asset and ensure it belongs to this user
    const asset = await prisma.asset.findUnique({
      where: { id: assetId },
      include: { shares: true },
    });
    if (!asset || asset.ownerId !== req.userId) {
      return res.status(404).json({ error: "asset not found" });
    }

    // 2) Verify file presence on disk
    const absPath = safeJoinUpload(asset.storedName);
    let okOnDisk = false;
    try {
      const stat = await fs.stat(absPath);
      // sanity: size > 0 and is a file
      okOnDisk = stat.isFile() && stat.size > 0;
    } catch {
      okOnDisk = false;
    }
    if (!okOnDisk) {
      // If file isn't there, treat as conflict — DB says it exists but disk doesn't
      return res.status(409).json({ error: "file missing on disk", assetId });
    }

    // 3) Optionally ensure name matches (non-fatal, just info)
    const nameMatches =
      !originalName ||
      path.extname(originalName).toLowerCase().replace(/^\./, "") === asset.ext;

    // 4) Idempotent event write: mark "upload completed"
    // If you want strict idempotency, you can search for an event with meta.completed === true and skip creating a new one.
    await prisma.event.create({
      data: {
        assetId: asset.id,
        type: "upload",
        meta: {
          completed: true,
          nameMatches,
          originalName: originalName ?? null,
        },
      },
    });

    // 5) Obtain shareUrl (one share was created at upload time)
    const base = process.env.PUBLIC_WEB_URL?.trim() || inferBaseFromReq(req);
    // get (or re-use) the share record
    const share =
      asset.shares?.[0] ??
      (await prisma.share.findFirst({ where: { assetId: asset.id } }));
    const shareUrl = share ? joinUrl(base, `share/${share.code}`) : null;

    return res.json({
      ok: true,
      verified: true,
      fileOnDisk: true,
      asset: {
        id: asset.id,
        name: asset.originalName,
        size: asset.size,
        isImage: asset.isImage,
        ext: asset.ext,
      },
      shareUrl,
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: "complete failed" });
  }
});

export default router;
