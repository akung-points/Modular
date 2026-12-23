import express from "express";
import routerJurusan from "./routes/jurusanRoute.js";
import routerSantri from "./routes/santriRoute.js";
const app = express();
const PORT = 3000;

app.use(express.json())
app.use("/api/jurusan", routerJurusan);
app.use("/api/santri", routerSantri);

app.listen(PORT, () => {
  console.log(`Server sedang berjalan di PORT ${PORT}`);
});
