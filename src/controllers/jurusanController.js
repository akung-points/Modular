import jurusanModel from "../models/jurusanModel.js";
import { resGagal, resSukses } from "../utils/response.js";


const getJurusan = (req, res) => {
  return resSukses(res, 200, "Data jurusan ditemukan", jurusanModel);
};

export { getJurusan };
