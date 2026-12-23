import express from "express";
import { getSantri, addSantri } from "../controllers/santriController.js";
import { validasiAddSantri, cekId } from "../middlewares/validasi.js";
const router = express.Router();

router.get("/", getSantri);
router.post("/add", validasiAddSantri, cekId, addSantri);

export default router;
