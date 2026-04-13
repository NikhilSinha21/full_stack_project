const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const {
  createCommunity,
  getCommunities,
  joinCommunity,
  getCommunity,
  leaveCommunity
} = require("../controllers/communityController");

router.post("/create", auth, createCommunity);
router.get("/all", getCommunities);
router.post("/join/:id", auth, joinCommunity);
router.get("/:id", getCommunity);
router.post("/leave/:id", auth, leaveCommunity);

module.exports = router;