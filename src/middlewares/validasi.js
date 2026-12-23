import { resGagal } from "../utils/response.js";
import jurusanModel from "../models/jurusanModel.js";

const validasiAddSantri = (req, res, next) => {
  const { nama, jurusan_id, alamat } = req.body;

  // cek inputan nama, supaya tidak kosong, dan tidak diisi dengan angka
  if (!nama || typeof nama === "number") {
    return resGagal(res, 400, "Maaf, inputan nama tidak sesuai");
  }
  if (!jurusan_id || typeof jurusan_id !== "number") {
    return resGagal(res, 400, "Maaf, inputan jurusan tidak sesuai");
  }
  if (alamat == "") {
    return resGagal(res, 400, "Maaf, inputan alamat tidak sesuai");
  }
  next();
};

const cekId = (req, res, next) => {
  // cek jurusan_id
  const { jurusan_id } = req.body;
  const cocok = jurusanModel.find((e) => e.id === jurusan_id);
  if (!cocok) {
    return resGagal(res, 400, "Maaf, field jurusan_id tidak sesuai");
  }
  next();
};
export { validasiAddSantri, cekId };
