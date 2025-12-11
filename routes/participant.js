const express = require("express");
const router = express.Router();
const { ParticipantController } = require("../controllers");

// GET semua peserta
router.get("/", ParticipantController.findAll);

// GET 1 peserta berdasarkan ID
router.get("/:number", ParticipantController.findOne);

// POST tambah peserta baru
router.post("/", ParticipantController.create);

// PUT update peserta (replace seluruh data)
router.put("/:id", ParticipantController.update);

// PATCH update sebagian data
// router.patch("/:id", ParticipantController.updatePartial);

// DELETE peserta
router.delete("/:id", ParticipantController.delete);

module.exports = router;
