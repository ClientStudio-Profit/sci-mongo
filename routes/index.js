const express = require("express");
const router = express.Router();

const participantRoutes = require("./participant.routes");
const likeRoutes = require("./like.routes");
const matchRoutes = require("./match.routes");

// Daftar semua endpoint utama
router.use("/participants", participantRoutes);
router.use("/likes", likeRoutes);
router.use("/matches", matchRoutes);

module.exports = router;
