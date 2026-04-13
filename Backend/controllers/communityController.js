const Community = require("../models/community");

// CREATE COMMUNITY
exports.createCommunity = async (req, res) => {
  try {
    const { name, description } = req.body;

    const exists = await Community.findOne({ name });
    if (exists) {
      return res.status(400).json({ msg: "Community already exists" });
    }

    const community = await Community.create({
      name,
      description,
      createdBy: req.user.id,
      members: [req.user.id], // creator auto-joins
    });

    res.json(community);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL COMMUNITIES
exports.getCommunities = async (req, res) => {
  try {
    const communities = await Community.find();
    res.json(communities);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// JOIN COMMUNITY
exports.joinCommunity = async (req, res) => {
  try {
    const community = await Community.findById(req.params.id);

    if (!community) {
      return res.status(404).json({ msg: "Community not found" });
    }

    const userId = req.user.id;

    // prevent duplicates safely
    const alreadyJoined = community.members.some(
      (m) => m.toString() === userId
    );

    if (!alreadyJoined) {
      community.members.push(userId);
      await community.save();
    }

    const updated = await Community.findById(req.params.id);

    res.json({
      msg: alreadyJoined ? "Already joined" : "Joined successfully",
      community: updated,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.leaveCommunity = async (req, res) => {
  try {
    const community = await Community.findById(req.params.id);

    if (!community) {
      return res.status(404).json({ msg: "Not found" });
    }

    community.members = community.members.filter(
      (id) => id.toString() !== req.user.id
    );

    await community.save();

    res.json({ msg: "Left community", community });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET SINGLE COMMUNITY
exports.getCommunity = async (req, res) => {
  try {
    const community = await Community.findById(req.params.id).populate("members", "name email");
    res.json(community);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};