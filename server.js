require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const routes = require("./routes");
const swaggerDocument = require("./swagger");
const app = express();
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.json({ message: "API is running" });
});
app.get("/api-docs.json", (req, res) => {
  res.json(swaggerDocument);
});
// Health Check
app.get("/health", (req, res) => {
  res.json({ message: "API is active" });
});

// Routes
app.use("/", routes);

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  await connectDB(); // connect to db dulu

  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
};

startServer();
