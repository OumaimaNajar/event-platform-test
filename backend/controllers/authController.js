const bcrypt = require("bcryptjs");  // ✅ manquait
const jwt = require("jsonwebtoken"); // ✅ manquait
require("dotenv").config();
const clientModel = require("../models/clientModel");

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ error: "Tous les champs sont requis" });

    const hashed = await bcrypt.hash(password, 10);
    const client = await clientModel.createClient(name, email, hashed);

    const token = jwt.sign({ id: client.id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({ client, token });
  } catch (err) {
    if (err.code === "23505") return res.status(409).json({ error: "Email déjà utilisé" });
    res.status(500).json({ error: "Erreur serveur" });
  }
};

const signin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: "Email et mot de passe requis" });

    const client = await clientModel.findClient(email); // ✅ nom corrigé
    if (!client) return res.status(404).json({ error: "Client non trouvé" });

    const valid = await bcrypt.compare(password, client.password);
    if (!valid) return res.status(401).json({ error: "Mot de passe incorrect" });

    const token = jwt.sign({ id: client.id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    const { password: _, ...clientData } = client;
    res.json({ client: clientData, token });
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};

module.exports = { signup, signin };