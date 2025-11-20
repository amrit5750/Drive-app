import { Router } from "express";
import fs from "fs";
import fsp from "fs/promises";
import path from "path";
import { prisma } from "../prisma";
import { safeJoinUpload } from "../lib/storage";

const router = Router();

/**
 * GET /s/:code  → streams the underlying file
 * - inline for images (so they open in the browser)
 * - attachment for other types (download)
 * - supports Range for media (mp4, webm, mp3, etc.)
 */
router.get("/:code", async (req, res) => {
  try {
    const code = req.params.code;

    const share = await prisma.share.findUnique({
      where: { code },
      include: { asset: true },
    });

    if (!share || !share.asset) {
      return res.status(404).type("text/plain").send("Share not found");
    }

    const a = share.asset;

    // absolute path from storedName (safe against traversal)
    const absPath = safeJoinUpload(a.storedName);

    // ensure file really exists on disk
    let stat: fs.Stats;
    try {
      stat = await fsp.stat(absPath);
    } catch {
      // the DB row exists but the file got removed by hand -> treat as gone
      return res
        .status(410)
        .type("text/plain")
        .send("File no longer available");
    }

    // record a "view" or "download" event (lightweight, fire-and-forget)
    prisma.event
      .create({
        data: { assetId: a.id, type: a.isImage ? "view" : "download" },
      })
      .catch(() => {
        /* ignore */
      });

    const mime = a.mime || "application/octet-stream";
    const filename = a.originalName || "file";

    // For images: inline; others: attachment (download)
    const isInline = a.isImage;

    // Media: support Range
    const range = req.headers.range;
    const isMedia = ["video/", "audio/"].some((p) => mime.startsWith(p));

    if (isMedia && range) {
      // Range format: "bytes=start-end"
      const m = /bytes=(\d*)-(\d*)/.exec(range);
      if (!m) return res.status(416).end();

      let start = m[1] ? parseInt(m[1], 10) : 0;
      let end = m[2] ? parseInt(m[2], 10) : stat.size - 1;
      if (Number.isNaN(start)) start = 0;
      if (Number.isNaN(end) || end >= stat.size) end = stat.size - 1;

      const chunkSize = end - start + 1;

      res.writeHead(206, {
        "Content-Range": `bytes ${start}-${end}/${stat.size}`,
        "Accept-Ranges": "bytes",
        "Content-Length": chunkSize,
        "Content-Type": mime,
        "Content-Disposition": `${
          isInline ? "inline" : "attachment"
        }; filename*=UTF-8''${encodeURIComponent(filename)}`,
      });

      fs.createReadStream(absPath, { start, end }).pipe(res);
      return;
    }

    // No range: full content
    res.writeHead(200, {
      "Content-Type": mime,
      "Content-Length": stat.size,
      "Content-Disposition": `${
        isInline ? "inline" : "attachment"
      }; filename*=UTF-8''${encodeURIComponent(filename)}`,
      "Cache-Control": "public, max-age=31536000, immutable",
    });

    fs.createReadStream(absPath).pipe(res);
  } catch (err) {
    console.error(err);
    res.status(500).type("text/plain").send("Failed to serve file");
  }
});

export default router;
