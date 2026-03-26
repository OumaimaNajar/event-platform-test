const pool = require("../config/db")

const getEvents = async () => {
 const result = await pool.query("SELECT * FROM events")
 return result.rows
}

const getEvent = async (id) => {
 const result = await pool.query(
  "SELECT * FROM events WHERE id=$1",
  [id]
 )
 return result.rows[0]
}

const createEvent = async (title, description, date) => {
 const result = await pool.query(
  "INSERT INTO events(title,description,date) VALUES($1,$2,$3) RETURNING *",
  [title, description, date]
 )
 return result.rows[0]
}

const deleteEvent = async (id) => {
 await pool.query("DELETE FROM events WHERE id=$1",[id])
}

module.exports = {
 getEvents,
 getEvent,
 createEvent,
 deleteEvent
}