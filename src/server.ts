import express from "express";
import { payload402 } from "./middleware/payload402";

export const app = express();

app.use(express.json());

app.post("/api/example", payload402(), (req, res) => {
  res.json({
    success: true,
    message: "Payload processed successfully",
  });
});
