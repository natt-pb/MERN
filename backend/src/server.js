import express from "express";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "../Config/db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001

connectDB();

app.use(express.json())

app.use((req, res, next) => {
  console.group("We just got a new request")
  next();
})
app.use("/api/notes", notesRoutes)

app.listen(PORT, () => {
  console.log("Server started on PORT:", PORT);
});