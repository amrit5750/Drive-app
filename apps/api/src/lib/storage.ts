import fs from "fs";
import fsp from "fs/promises";
import path from "path";
import crypto from "crypto";
import { ENV } from "../env";

export function ensureUploadDir() {
  fs.mkdirSync(ENV.UPLOAD_DIR, { recursive: true });
}

export function safeJoinUpload(storedName: string) {
  const p = path.resolve(ENV.UPLOAD_DIR, storedName);
  // Prevent path traversal: ensure file remains inside UPLOAD_DIR
  if (!p.startsWith(path.resolve(ENV.UPLOAD_DIR) + path.sep)) {
    throw new Error("Invalid path traversal");
  }
  return p;
}

export function randomStoredName(ext: string) {
  const base = crypto.randomBytes(16).toString("hex");
  const cleanExt = ext.replace(/^\./, "");
  return `${base}.${cleanExt}`;
}

export async function deleteFileIfExists(storedName: string) {
  try {
    const p = safeJoinUpload(storedName);
    await fsp.unlink(p);
  } catch {
    // ignore
  }
}
