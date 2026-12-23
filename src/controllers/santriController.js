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
function addSantri(req, res) {
  const { nama, jurusan_id, alamat } = req.body;

  const dataBaru = {
    id: santriModel.length + 1,
    nama,
    jurusan_id,
    alamat,
  };
  santriModel.push(dataBaru);
  return resSukses(res, 201, "Data santri berhasil di tambahkan", dataBaru);
}

function deleteSantri(req, res) {
  const id  = Number(req.params.id);
  const ketemu = santriModel.findIndex((e) => e.id === id);

  santriModel.splice(ketemu,1);
  return resSukses(res, 200, "Data berhasil di hapus", null);
}

export { getSantri, addSantri, deleteSantri };
