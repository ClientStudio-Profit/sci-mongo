const express = require("express");
const router = express.Router();
const { MatchController } = require("../controllers");

// Match
router.get("/", MatchController.findAll);
router.get("/search/:number/:gender", MatchController.findByParticipant);
router.post("/matches/generate", MatchController.generateMatches);
router.delete("/:id", MatchController.delete);

module.exports = router;
