const Like = require("../models/Like");
const Match = require("../models/Match");
const Participant = require("../models/Participant");

class LikeController {
  // ===============================
  // SUBMIT LIKES + AUTO MATCH
  // ===============================
  static async submit(req, res) {
    try {
      const { participantId, likes } = req.body;

      if (!participantId || !Array.isArray(likes))
        return res.status(400).json({ message: "Invalid payload" });

      if (likes.length === 0)
        return res
          .status(400)
          .json({ message: "Choose at least 1 participant" });

      if (likes.length > 4)
        return res.status(400).json({ message: "Max 4 likes allowed" });

      // sender
      const sender = await Participant.findById(participantId);
      if (!sender)
        return res.status(404).json({ message: "Participant not found" });

      // ❌ duplicate id
      const uniqueLikes = [...new Set(likes)];
      if (uniqueLikes.length !== likes.length)
        return res.status(400).json({ message: "Duplicate likes detected" });

      // validate target
      for (const targetId of likes) {
        if (targetId === participantId)
          return res.status(400).json({ message: "Cannot like yourself" });

        const target = await Participant.findById(targetId);
        if (!target)
          return res
            .status(404)
            .json({ message: "Target participant not found" });

        if (target.gender === sender.gender)
          return res.status(400).json({ message: "Same gender not allowed" });
      }

      // find or create like doc
      let likeDoc = await Like.findOne({ participantId });

      if (!likeDoc) {
        likeDoc = await Like.create({
          participantId,
          fullName: sender.fullName,
          number: sender.number,
          gender: sender.gender,
          image: sender.image,
          address: sender.address,
          likes: [],
        });
      }

      // replace likes
      likeDoc.likes = likes;
      await likeDoc.save();

      // ===============================
      // 🔥 AUTO GENERATE MATCH
      // ===============================
      let matchesCreated = 0;

      for (const targetId of likes) {
        const targetLikeDoc = await Like.findOne({
          participantId: targetId,
          likes: participantId,
        });

        if (!targetLikeDoc) continue;

        // normalize order (prevent duplicate)
        const pair = [participantId, targetId].sort();

        const exists = await Match.findOne({
          p1: pair[0],
          p2: pair[1],
        });

        if (exists) continue;

        await Match.create({
          p1: pair[0],
          p2: pair[1],
        });

        matchesCreated++;
      }

      res.status(201).json({
        message: "Likes submitted successfully",
        totalLikes: likeDoc.likes.length,
        matchesCreated,
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }

  static async findAll(req, res) {
    const likes = await Like.find().populate("likes");
    res.json(likes);
  }

  static async deleteAll(req, res) {
    await Like.deleteMany({});
    await Match.deleteMany({});
    res.json({ message: "All likes & matches deleted" });
  }
}

module.exports = LikeController;
