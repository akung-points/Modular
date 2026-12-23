import santriModel from "../models/santriModel.js";
import { resGagal, resSukses } from "../utils/response.js";
import jurusanModel from "../models/jurusanModel.js";

const resBaru = (santri, jurusan) => {
  return santri.map((san) => {
    const jurus = jurusan.find((items) => items.id === san.jurusan_id);
    return {
      id: san.id,
      nama: san.nama,
      jurusan_id: san.jurusan_id,
      nama_jurusan: jurus ? jurus.nama_jurusan : "",
      alamat: san.alamat,
    };
  });
};
const getSantri = (req, res) => {
  const dataBaru = resBaru(santriModel, jurusanModel);
  return resSukses(res, 200, "Data santri ditemukan", dataBaru);
};

export { getSantri };
