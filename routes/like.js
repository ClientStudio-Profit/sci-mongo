const express = require("express");
const router = express.Router();
const { LikeController } = require("../controllers");

// GET semua like (opsional utk admin cek)
router.get("/", LikeController.findAll);

// POST tambah like
router.post("/", LikeController.create);

module.exports = router;
