const express = require("express");
const { handleCreateContact, handleGetContacts } = require("../controller/contact.controller");
const { requireAuth } = require("../middleware/auth");

const ContactRouter = express.Router();
ContactRouter.post("/", handleCreateContact);                   // public: website contact form
ContactRouter.get("/formdata", requireAuth, handleGetContacts); // admin only

module.exports = { ContactRouter };
