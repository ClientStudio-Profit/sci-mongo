const express = require("express");
const router = express.Router();
const { MatchController } = require("../controllers");

// GET daftar match (populate nama peserta)
router.get("/", MatchController.findAll);

module.exports = router;
