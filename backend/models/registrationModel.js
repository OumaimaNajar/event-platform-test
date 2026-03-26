const pool = require("../config/db")

const registerClient = async (clientId,eventId) => {

 const result = await pool.query(
  "INSERT INTO registrations(client_id,event_id) VALUES($1,$2) RETURNING *",
  [clientId,eventId]
 )

 return result.rows[0]
}

const getClientsByEvent = async (eventId) => {

 const result = await pool.query(
 `
 SELECT clients.id,clients.name,clients.email
 FROM registrations
 JOIN clients ON registrations.client_id = clients.id
 WHERE registrations.event_id=$1
 `,
 [eventId]
 )

 return result.rows
}

module.exports = {
 registerClient,
 getClientsByEvent
}