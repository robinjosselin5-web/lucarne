import express from "express";
import healthActions from "./modules/health/healthActions";

const router = express.Router();

/* Santé */
router.get("/health", healthActions.check);

export default router;
