import express from "express";
import { Config } from "../models/Config.js";

const router = express.Router();

router.get("/api/configurations/:id", async (req, res) => {
  try {
    const config = await Config.findOne(
      { configurationId: req.params.id },
      { matrix: 1, _id: 0 }
    );

    if (!config) {
      return res.status(404).json({ message: "Configuration not found" });
    }

    res.json(config.matrix);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

router.put("/api/configurations/:id", async (req, res) => {
  try {
    const { remark } = req.body;

    await Config.updateOne(
      { configurationId: req.params.id },
      { $set: { remark } }
    );

    res.json({ message: "success" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
