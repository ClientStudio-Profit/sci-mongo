const express = require("express");
const router = express.Router();
const { MatchController } = require("../controllers");

router.get("/", MatchController.getMatches);
router.post("/generate", MatchController.generateMatches);
router.delete("/", MatchController.deleteAll);

module.exports = router;
