import { Router } from "express";
import { prisma } from "../prisma";
import path from "path";
import { ENV } from "../env";
import { safeJoinUpload } from "../lib/storage";
import fs from "fs";

const router = Router();

// list for the current user
// src/routes/assets.ts (or wherever your /assets route is)
router.get("/assets", async (req, res) => {
  if (!req.userId) return res.status(401).json({ error: "unauthorized" });

  const assets = await prisma.asset.findMany({
    where: { ownerId: req.userId },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      originalName: true,
      size: true,
      isImage: true,
      createdAt: true,
      _count: {
        // 👈 add this
        select: { shares: true },
      },
    },
  });

  res.json(assets);
});

// stats (global or user scope; here: user scope to match your UI header)
router.get("/stats", async (req, res) => {
  if (!req.userId) return res.status(401).json({ error: "unauthorized" });

  const [images, files, shares] = await Promise.all([
    prisma.asset.count({ where: { ownerId: req.userId, isImage: true } }),
    prisma.asset.count({ where: { ownerId: req.userId } }),
    prisma.share.count({ where: { createdBy: req.userId } }),
  ]);

  // more ideas: total bytes, last upload time, active shares
  const bytes = await prisma.asset.aggregate({
    where: { ownerId: req.userId },
    _sum: { size: true },
  });

  res.json({
    imagesUploaded: images,
    totalFiles: files,
    sharesCreated: shares,
    storageUsedBytes: bytes._sum.size ?? 0,
  });
});

// direct file download for owner (optional; sharing uses /s/:code below)
router.get("/assets/:id/download", async (req, res) => {
  if (!req.userId) return res.status(401).json({ error: "unauthorized" });
  const asset = await prisma.asset.findFirst({
    where: { id: req.params.id, ownerId: req.userId },
  });
  if (!asset) return res.status(404).json({ error: "not found" });

  const file = safeJoinUpload(asset.storedName);
  if (!fs.existsSync(file))
    return res.status(404).json({ error: "file missing" });

  res.download(file, asset.originalName);
});

export default router;
