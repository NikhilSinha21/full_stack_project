const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    console.error("No token provided in the request headers.");
    return res.status(401).json({ msg: "No token" });
  }

  try {
    const decoded = jwt.verify(token.replace("Bearer ", ""), process.env.JWT_SECRET); // Remove "Bearer " prefix before verification
    req.user = decoded;
    next();
  } catch (error) {
    console.error("Token verification error:", error); // Log the exact error
    return res.status(401).json({ msg: "Invalid token" });
  }
};