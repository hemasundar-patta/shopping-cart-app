const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async (req, res, next) => {
  const token = req.header("Authorization");

  if (!token) return res.status(401).send("Access denied");

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(verified._id);

    if (!user || user.token !== token)
      return res.status(401).send("Invalid session");

    req.user = user;
    next();
  } catch {
    res.status(400).send("Invalid token");
  }
};
