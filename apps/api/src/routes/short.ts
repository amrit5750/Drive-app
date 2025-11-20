// src/routes/short.ts
import { Router } from "express";
import { prisma } from "../prisma";
import { ENV } from "../env";

const router = Router();

// GET /share/:code -> redirect to the Next.js share page
router.get("/share/:code", async (req, res) => {
  const share = await prisma.share.findUnique({
    where: { code: req.params.code },
  });
  if (!share) return res.status(404).send("Not found");
  // CORS_ORIGIN is like http://localhost:3000
  res.redirect(`${ENV.CORS_ORIGIN}/share/${share.code}`);
});

export default router;
