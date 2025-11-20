// src/routes/raw.ts
import { Router } from "express";
import fs from "fs";
import { prisma } from "../prisma";
import { safeJoinUpload } from "../lib/storage";

const router = Router();

// GET /raw/:code   -> Content-Disposition: inline; support range for video
router.get("/raw/:code", async (req, res) => {
  const share = await prisma.share.findUnique({
    where: { code: req.params.code },
    include: { asset: true },
  });
  if (!share) return res.status(404).send("Not found");

  const a = share.asset;
  const abs = safeJoinUpload(a.storedName);

  // range support (video/audio)
  const stat = fs.statSync(abs);
  const range = req.headers.range;
  res.setHeader("Content-Type", a.mime || "application/octet-stream");
  res.setHeader(
    "Content-Disposition",
    `inline; filename="${encodeURIComponent(a.originalName)}"`
  );

  if (range) {
    const [startStr, endStr] = range.replace(/bytes=/, "").split("-");
    const start = parseInt(startStr, 10);
    const end = endStr ? parseInt(endStr, 10) : stat.size - 1;

    res.status(206);
    res.setHeader("Accept-Ranges", "bytes");
    res.setHeader("Content-Range", `bytes ${start}-${end}/${stat.size}`);
    res.setHeader("Content-Length", String(end - start + 1));

    fs.createReadStream(abs, { start, end }).pipe(res);
    return;
  }

  res.setHeader("Content-Length", String(stat.size));
  fs.createReadStream(abs).pipe(res);
});

export default router;
