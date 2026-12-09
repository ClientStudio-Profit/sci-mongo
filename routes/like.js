const express = require("express");
const router = express.Router();
const { LikeController } = require("../controllers");

router.get("/", LikeController.findAll);
router.post("/submit", LikeController.submit);
router.delete("/deleteAll", LikeController.deleteAll);
router.delete("/:id", LikeController.deleteOne);

module.exports = router;
