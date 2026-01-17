import express from "express";
import { hello, API } from "./routes.js";

const app = express();
const PORT = 3000;

app.get("/hello", hello);

app.get("/api/names", API);

app.listen(PORT, () => {
  console.log("Listening on 3000");
});
