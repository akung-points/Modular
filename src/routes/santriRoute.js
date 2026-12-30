import express from "express";
import {
  getSantri,
  addSantri,
  deleteSantri,
  search,
  updateSantri,
  chall,
  hitungSantri,
} from "../controllers/santriController.js";
import {
  validasiAddSantri,
  cekId,
  cekIdSantri,
  cekUpdate,
} from "../middlewares/validasi.js";

const router = express.Router();

router.get("/", getSantri);
router.get("/search", search);
router.get("/challenge", chall);
router.get("/total", hitungSantri);
router.post("/add", validasiAddSantri, cekId, addSantri);
router.delete("/delete/:id", cekIdSantri, deleteSantri);
router.put("/update/:id", validasiAddSantri, cekUpdate, updateSantri);

export default router;