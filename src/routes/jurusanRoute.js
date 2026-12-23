import express from "express";
import { getJurusan } from "../controllers/jurusanController.js";
const router = express.Router();

router.get("/", getJurusan);

export default router;
