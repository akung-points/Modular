import jurusanModel from "../models/jurusanModel.js";
import { resGagal, resSukses } from "../utils/response.js";

const getJurusan = (req, res) => {
  return resSukses(res, 200, "Data jurusan ditemukan", jurusanModel);
};

const addJurusan = (req, res) => {
  const { kode, nama_jurusan } = req.body;
  const idBaru =
    jurusanModel.length > 0 ? Math.max(...jurusanModel.map((e) => e.id)) : 0;
  const dataBaru = {
    id: idBaru + 1,
    kode,
    nama_jurusan,
  };
  jurusanModel.push(dataBaru);
  return resSukses(res, 201, "Data berhasil ditambahkan", dataBaru);
};

const updateJurusan = (req, res) => {
  const id = Number(req.params.id);
  const { kode, nama_jurusan } = req.body;
  const ketemu = jurusanModel.findIndex((e) => e.id === id);
  if (ketemu === -1) {
    return resGagal(res, 404, "Maaf, data tidak ditemukan");
  }
  const dataBaru = {
    id: jurusanModel[ketemu].id,
    kode,
    nama_jurusan,
  };
  jurusanModel[ketemu] = dataBaru;
  return resSukses(res, 200, "Data berhasil di update");
};

const deleteJurusan = (req, res) => {
  const id = Number(req.params.id);
  const ketemu = jurusanModel.findIndex((e) => e.id === id)
  jurusanModel.splice(ketemu,1)
  return resSukses(res,200,"Data berhasil di hapus",null)
}

const hitungJurusan = (req, res) => {
  const total = jurusanModel.length;
  return resSukses(res,200,"Berikut total data jurusan", total)
}

export { getJurusan, addJurusan, updateJurusan, deleteJurusan, hitungJurusan };
