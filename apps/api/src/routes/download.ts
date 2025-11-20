// src/routes/download.ts
import { Router } from "express";
import fs from "fs";
import { prisma } from "../prisma";
import { safeJoinUpload } from "../lib/storage";

const router = Router();

// GET /download/:code -> Content-Disposition: attachment
router.get("/download/:code", async (req, res) => {
  const share = await prisma.share.findUnique({
    where: { code: req.params.code },
    include: { asset: true },
  });
  if (!share) return res.status(404).send("Not found");

  const a = share.asset;
  const abs = safeJoinUpload(a.storedName);
  const stat = fs.statSync(abs);

  res.setHeader("Content-Type", a.mime || "application/octet-stream");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${encodeURIComponent(a.originalName)}"`
  );
  res.setHeader("Content-Length", String(stat.size));

  fs.createReadStream(abs).pipe(res);
});

export default router;
