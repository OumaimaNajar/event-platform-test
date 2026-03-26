const eventModel = require("../models/eventModel")
const registrationModel = require("../models/registrationModel")


// get all events
const getEvents = async (req, res) => {
  try {
    const events = await eventModel.getEvents();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};


// get event by id
const getEvent = async (req, res) => {
  try {
    const event = await eventModel.getEvent(req.params.id);
    if (!event) return res.status(404).json({ error: "Évènement non trouvé" });
    res.json(event);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};


// create event
const createEvent = async (req, res) => {
  try {
    const { title, description, date} = req.body;
    if (!title || !date) return res.status(400).json({ error: "Titre et date requis" });

    const event = await eventModel.createEvent(title, description, date);
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};


// delete event
const deleteEvent = async (req, res) => {
  try {
    await eventModel.deleteEvent(req.params.id);
    res.json({ message: "Évènement supprimé" });
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};


// add client registration to event
// POST /events/:id/register  — nécessite token JWT
const register = async (req, res) => {
  try {
    const event_id = req.params.id;
    const client_id = req.client.id; // ✅ injecté par authMiddleware via JWT

    const reg = await registrationModel.registerClient(client_id, event_id);
    res.status(201).json(reg);
  } catch (err) {
    if (err.code === "23505")
      return res.status(409).json({ error: "Déjà inscrit à cet évènement" });
    res.status(500).json({ error: "Erreur serveur" });
  }
};

// get clients registered to an event
const getClients = async (req, res) => {
  try {
    const clients = await registrationModel.getClientsByEvent(req.params.id);
    res.json(clients);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur" });
  }
};




module.exports = {
 getEvents,
 getEvent,
 createEvent,
 deleteEvent,
 register,
 getClients
}