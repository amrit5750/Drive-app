// src/routes/shares.ts
import { Router } from "express";
import path from "path";
import fs from "fs/promises";
import { prisma } from "../prisma";
import { safeJoinUpload } from "../lib/storage";

const router = Router();

// GET /api/shares/:code  -> JSON metadata used by the web page
router.get("/shares/:code", async (req, res) => {
  const share = await prisma.share.findUnique({
    where: { code: req.params.code },
    include: { asset: true },
  });
  if (!share) return res.status(404).json({ error: "not found" });

  const a = share.asset;
  return res.json({
    code: share.code,
    id: a.id,
    name: a.originalName,
    size: a.size,
    mime: a.mime,
    ext: a.ext,
    isImage: a.isImage,
    kind: a.kind, // image|document|media|archive|code
    // raw and download endpoints your page can link to
    rawUrl: `/raw/${share.code}`,
    downloadUrl: `/download/${share.code}`,
    // optional: expiresAt if you want to show TTL
    expiresAt: a.expiresAt,
  });
});

export default router;
