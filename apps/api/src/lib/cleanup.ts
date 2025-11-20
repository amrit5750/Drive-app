import cron from "node-cron";
import path from "path";
import fs from "fs/promises";
import { prisma } from "../prisma";
import { ENV } from "../env";
import { safeJoinUpload, deleteFileIfExists } from "./storage";

export function startCleanupCron() {
  // run every day at 03:15
  cron.schedule("15 3 * * *", async () => {
    try {
      const now = new Date();
      const expired = await prisma.asset.findMany({
        where: { expiresAt: { lt: now } },
        select: { id: true, storedName: true },
      });

      for (const a of expired) {
        // double-safety: only delete files inside UPLOAD_DIR
        await deleteFileIfExists(a.storedName);
        await prisma.asset.delete({ where: { id: a.id } });
        await prisma.event
          .create({
            data: { assetId: a.id, type: "delete", meta: { reason: "ttl" } },
          })
          .catch(() => {});
      }
    } catch (e) {
      console.error("[cleanup] error", e);
    }
  });
}
