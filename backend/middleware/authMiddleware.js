const jwt = require("jsonwebtoken");
require("dotenv").config();

const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer "))
    return res.status(401).json({ error: "Token manquant" });

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.client = decoded; // { id: ... }
    next();
  } catch (err) {
    res.status(401).json({ error: "Token invalide ou expiré" });
  }
};

module.exports = { protect };