import "dotenv/config";

function required(key: string) {
  const v = process.env[key];
  if (!v) throw new Error(`Missing env ${key}`);
  return v;
}

export const ENV = {
  DATABASE_URL: required("DATABASE_URL"),
  UPLOAD_DIR: required("UPLOAD_DIR"),
  PUBLIC_BASE_URL: required("PUBLIC_BASE_URL"),
  MAX_UPLOAD_BYTES: parseInt(process.env.MAX_UPLOAD_BYTES ?? "33554432", 10),
  TTL_DAYS: parseInt(process.env.TTL_DAYS ?? "30", 10),
  CORS_ORIGIN: process.env.CORS_ORIGIN ?? "*",
};
