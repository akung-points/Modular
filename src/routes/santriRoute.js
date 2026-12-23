import express from "express";
import { getSantri, addSantri, deleteSantri } from "../controllers/santriController.js";
import {
  validasiAddSantri,
  cekId,
  cekIdSantri,
} from "../middlewares/validasi.js";
const router = express.Router();

router.get("/", getSantri);
router.post("/add", validasiAddSantri, cekId, addSantri);
router.delete("/delete/:id", cekIdSantri, deleteSantri);

export default router;
