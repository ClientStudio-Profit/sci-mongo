const express = require("express");
const router = express.Router();
const { ParticipantController } = require("../controllers");

// GET semua peserta
router.get("/", ParticipantController.findAll);

// GET 1 peserta berdasarkan ID
router.get("/:id", ParticipantController.findOne);

// POST tambah peserta baru
router.post("/", ParticipantController.create);

module.exports = router;
