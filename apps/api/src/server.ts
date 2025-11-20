import express from "express";
import morgan from "morgan";
import cors from "cors";
import { ENV } from "./env";
import { attachUser } from "./middleware/auth";
import { attachUserId } from "./middleware/user";
import uploadRoutes from "./routes/upload";
import assetRoutes from "./routes/assets";
import shareRoutes from "./routes/share";
import { startCleanupCron } from "./lib/cleanup";
import shareMeta from "./routes/shares";
import rawRoutes from "./routes/raw";
import downloadRoutes from "./routes/download";
import shortRoutes from "./routes/short";

const app = express();

app.use(cors({ origin: ENV.CORS_ORIGIN, credentials: true }));
app.use(morgan("dev"));
app.use(attachUserId);
app.use(express.json());
app.use(attachUser);

// ── Public, no auth: support both legacy root paths and /api-prefixed paths
app.use(rawRoutes); // /raw/:code (legacy)
app.use(downloadRoutes); // /download/:code (legacy)
app.use("/api", rawRoutes); // /api/raw/:code  ✅ new
app.use("/api", downloadRoutes); // /api/download/:code ✅ new

app.use(shortRoutes); // e.g. /s/:code or similar

// health
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// API (auth-backed or metadata)
app.use("/api", uploadRoutes);
app.use("/api", assetRoutes);
app.use("/api", shareMeta); // e.g. GET /api/shares/:code -> { rawUrl, downloadUrl, ... }
app.use("/api", shareRoutes); // public share listing/details if you expose them

// start cron
startCleanupCron();

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`API up on http://localhost:${PORT}`);
});
