const express = require("express");
const router = express.Router();
const { MatchController } = require("../controllers");

// Match
router.get("/", MatchController.findAll);
router.get("/search/:number", MatchController.findByParticipantNumber);
router.delete("/:id", MatchController.delete);

module.exports = router;
