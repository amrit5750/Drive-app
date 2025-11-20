import { fileTypeFromBuffer } from "file-type";

export const ALLOWED = {
  image: ["jpg", "jpeg", "png", "gif", "webp", "svg"],
  document: ["pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt", "md"],
  archive: ["zip", "tar", "gz", "rar"],
  media: ["mp3", "wav", "ogg", "mp4", "mov", "webm"],
  code: ["json", "xml", "csv", "js", "ts", "py", "java"],
};

export const DISALLOWED = [
  "exe",
  "msi",
  "sh",
  "bat",
  "iso",
  "img",
  "bin",
  "dat",
];

// quick map for membership
const allowedSet = new Set(
  Object.values(ALLOWED)
    .flat()
    .map((s) => s.toLowerCase())
);
const disallowedSet = new Set(DISALLOWED);

export type Kind = keyof typeof ALLOWED;

export function classifyByExt(ext: string): { ok: boolean; kind?: Kind } {
  const e = ext.toLowerCase().replace(/^\./, "");
  if (disallowedSet.has(e)) return { ok: false };
  if (!allowedSet.has(e)) return { ok: false };

  for (const k of Object.keys(ALLOWED) as Kind[]) {
    if (ALLOWED[k].includes(e)) return { ok: true, kind: k };
  }
  return { ok: false };
}

/**
 * Best-effort magic-bytes match (will fail for some text types & svg).
 * We allow if:
 *  - extension is in whitelist AND
 *  - magic-bytes mime is broadly consistent (when detectable)
 */
export async function verifyMagicBytes(buf: Buffer, ext: string) {
  const ft = await fileTypeFromBuffer(buf).catch(() => undefined);
  const e = ext.toLowerCase().replace(/^\./, "");

  // cases where file-type often returns undefined but are plain text:
  const textLike = new Set([
    "txt",
    "md",
    "csv",
    "json",
    "xml",
    "js",
    "ts",
    "py",
    "java",
    "svg",
  ]);

  if (!ft) return textLike.has(e); // accept when extension is known text-like

  // quick consistency checks
  if (ALLOWED.image.includes(e) && !ft.mime.startsWith("image/")) return false;
  if (
    ALLOWED.media.includes(e) &&
    !(ft.mime.startsWith("audio/") || ft.mime.startsWith("video/"))
  )
    return false;

  // documents
  if (["pdf"].includes(e) && ft.mime !== "application/pdf") return false;

  return true;
}
