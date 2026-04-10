import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();

app.use(cors()); // important

app.get("/api/classify", async (req, res) => {
  try {
    const { name } = req.query;

    // ❌ 400: Missing
    if (!name) {
      return res.status(400).json({
        status: "error",
        message: "Name parameter is required",
      });
    }

    // ❌ 422: Not string
    if (typeof name !== "string") {
      return res.status(422).json({
        status: "error",
        message: "Name must be a string",
      });
    }

    // 🔗 Call Genderize API
    const response = await axios.get(
      `https://api.genderize.io?name=${name}`
    );

    const data = response.data;

    // ❌ Edge case
    if (!data.gender || data.count === 0) {
      return res.status(422).json({
        status: "error",
        message: "No prediction available for the provided name",
      });
    }

    // ✅ Process data
    const probability = data.probability;
    const sample_size = data.count;

    const is_confident =
      probability >= 0.7 && sample_size >= 100;

    const processed_at = new Date().toISOString();

    return res.json({
      status: "success",
      data: {
        name: data.name,
        gender: data.gender,
        probability,
        sample_size,
        is_confident,
        processed_at,
      },
    });

  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});