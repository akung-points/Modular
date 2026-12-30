import express from "express";
import { addJurusan, deleteJurusan, getJurusan, hitungJurusan, updateJurusan } from "../controllers/jurusanController.js";
const router = express.Router();

router.get("/", getJurusan);
router.get("/total", hitungJurusan);
router.post("/add", addJurusan);
router.put("/update/:id", updateJurusan);
router.delete("/delete/:id", deleteJurusan);

export default router;
