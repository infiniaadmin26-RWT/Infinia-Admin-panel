const { ContactModel } = require("../model/contact.model");

const handleCreateContact = async (req, res) => {
  try {
    const { firstName, lastName, company, email, phoneNumber, message } = req.body;
    await new ContactModel({ firstName, lastName, company, email, phoneNumber, message }).save();
    res.status(201).json({ msg: "Form submitted successfully", success: true });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

const handleGetContacts = async (req, res) => {
  try {
    const data = await ContactModel.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

module.exports = { handleCreateContact, handleGetContacts };
