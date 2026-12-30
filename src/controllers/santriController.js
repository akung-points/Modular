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

const resChall = (santri, jurusan) => {
  return santri.map((san) => {
    const jurus = jurusan.find((e) => e.id === san.jurusan_id);
    return {
      id: san.id,
      nama: san.nama,
      jurusan: jurus,
      nama_jurusan: jurus ? jurus.jurusan : "",
      alamat: san.alamat,
    };
  });
};

const chall = (req, res) => {
  const dataBaru = resChall(santriModel, jurusanModel);
  return resSukses(res, 200, "Challenge", dataBaru);
};

const getSantri = (req, res) => {
  const dataBaru = resBaru(santriModel, jurusanModel);
  return resSukses(res, 200, "Data santri ditemukan", dataBaru);
};

function addSantri(req, res) {
  const { nama, jurusan_id, alamat } = req.body;

  // kalau data array objek nya habis atau ke id tidak ada maka ini akan menghasilkan 0
  const idBaru =
    santriModel.length > 0 ? Math.max(...santriModel.map((e) => e.id)) : 0;
  const dataBaru = {
    id: idBaru + 1,
    nama,
    jurusan_id,
    alamat,
  };
  santriModel.push(dataBaru);
  return resSukses(res, 201, "Data santri berhasil di tambahkan", dataBaru);
}

function deleteSantri(req, res) {
  const id = Number(req.params.id);
  const ketemu = santriModel.findIndex((e) => e.id === id);

  santriModel.splice(ketemu, 1);
  return resSukses(res, 200, "Data berhasil di hapus", null);
}

const search = (req, res) => {
  // simulasi nyari data santri berdasarkan nama
  const key = req.query.keyword;
  // disini letak fungsi nya buat eksekusi proses tersbut
  // karena disini menggunakan array objek, maka harus spesifik pada key nama
  const ketemu = santriModel.filter((santri) => {
    return santri.nama.toLowerCase().includes(key.toLowerCase());
  });
  return resSukses(res, 200, "Filter data santri", ketemu);
};

const updateSantri = (req, res) => {
  const ketemu = req.idKetemu;
  // tangkap req body
  const { nama, jurusan_id, alamat } = req.body;
  // setelah ini akan pakai kondisi yang ada pada middleware validasi inputSantri
  // eksekusi proses update dengan PUT

  // siapkan format data baru
  const dataBaru = {
    id: santriModel[ketemu].id,
    nama,
    jurusan_id,
    alamat,
  };

  // eksekusi update data disini nih letaknya
  santriModel[ketemu] = dataBaru;
  return resSukses(res, 200, "Data berhasil di ubah", dataBaru);
};

const hitungSantri = (req, res) => {
  const total = santriModel.length;
  return resSukses(res,200,"Berikut total data jurusan", total)
}

export { getSantri, addSantri, deleteSantri, search, updateSantri, chall,hitungSantri };
