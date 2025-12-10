const express = require("express");
const router = express.Router();

const participantRoutes = require("./participant");
const likeRoutes = require("./like");
const matchRoutes = require("./match");

// Daftar semua endpoint utama
router.use("/participants", participantRoutes);
router.use("/likes", likeRoutes);
router.use("/matches", matchRoutes);

module.exports = router;
