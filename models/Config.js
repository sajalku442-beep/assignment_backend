import mongoose from "mongoose";

const configSchema = new mongoose.Schema(
  {
    configurationId: { type: String, required: true, unique: true },
    matrix: [[String]],
    remark: String,
  },
  { collection: "config" }
);

export const Config = mongoose.model("Config", configSchema);
