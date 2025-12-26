import express from "express";
import { payload402 } from "../src/middleware/payload402";

const app = express();
app.use(express.json());

app.post("/analyze", payload402(), (req, res) => {
  res.json({
    result: "Analysis complete",
  });
});

app.listen(4000, () => {
  console.log("Example API running on port 4000");
});
