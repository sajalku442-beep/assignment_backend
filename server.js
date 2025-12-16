import express, { urlencoded } from "express";
import mongoose from "mongoose";
import configRoutes from "./routers/Configure.js";
import cors from "cors";

const app = express();
app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: ["http://localhost:5173", "https://assignment-12-iota.vercel.app"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

mongoose
  .connect(
    "mongodb+srv://development:X3TcC8tKnI5JINuR@betalive.9sakb.gcp.mongodb.net/configDB"
  )
  .then(() => console.log("MongoDB connected to configDB"))
  .catch((err) => console.error(err));

app.use(configRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});