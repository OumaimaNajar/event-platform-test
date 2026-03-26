const pool = require("../config/db");

const createClient = async (name, email, hashedPassword) => {
  const result = await pool.query(
    "INSERT INTO clients(name, email, password) VALUES($1,$2,$3) RETURNING id, name, email",
    [name, email, hashedPassword]
  );
  return result.rows[0];
};

const findClient = async (email) => { // ✅ par email seulement
  const result = await pool.query(
    "SELECT * FROM clients WHERE email=$1",
    [email]
  );
  return result.rows[0];
};

module.exports = { createClient, findClient };