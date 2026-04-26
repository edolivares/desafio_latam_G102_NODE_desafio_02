import express from "express";
import { writeFile, readFile } from "node:fs/promises";
import cors from "cors";

const app = express();
const FILE_PATH = "repertorio.json";

app.use(express.json());
app.use(cors());
app.use(express.static("."));

const getRepertorio = async () => {
  const content = await readFile(FILE_PATH, "utf-8");
  return JSON.parse(content);
};

app.get("/canciones", async (req, res) => {
  const repertorio = await getRepertorio();
  res.json(repertorio);
});

app.post("/canciones", async (req, res) => {
  const cancion = req.body;
  const repertorio = await getRepertorio();
  repertorio.push(cancion);
  await writeFile(FILE_PATH, JSON.stringify(repertorio, null, 2));
  res.send("Canción agregada con éxito");
});

app.put("/canciones/:id", async (req, res) => {
  const { id } = req.params;
  const cancion = req.body;
  const repertorio = await getRepertorio();
  const index = repertorio.findIndex((c) => c.id == id);
  if (index === -1) return res.status(404).json({ message: "No encontrada" });
  repertorio[index] = cancion;
  await writeFile(FILE_PATH, JSON.stringify(repertorio, null, 2));
  res.send("Canción editada con éxito");
});

app.delete("/canciones/:id", async (req, res) => {
  const { id } = req.params;
  const repertorio = await getRepertorio();
  const index = repertorio.findIndex((c) => c.id == id);
  if (index === -1) return res.status(404).json({ message: "No encontrada" });
  repertorio.splice(index, 1);
  await writeFile(FILE_PATH, JSON.stringify(repertorio, null, 2));
  res.send("Canción eliminada con éxito");
});

app.listen(5000, () => {
  console.log("Servidor en http://localhost:5000");
});




