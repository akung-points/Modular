import express from "express";
import { getSantri } from "../controllers/santriController.js";
const router = express.Router();

router.get("/", getSantri);

export default router;
