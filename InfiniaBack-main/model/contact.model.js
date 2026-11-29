const mongoose = require("mongoose");

const contactSchema = mongoose.Schema(
  {
    firstName: { type: String, default: "" },
    lastName: { type: String, default: "" },
    company: { type: String, default: "" },
    email: { type: String, default: "" },
    phoneNumber: { type: String, default: "" },
    message: { type: String, default: "" },
  },
  { versionKey: false, timestamps: true }
);

const ContactModel = mongoose.model("contact", contactSchema);
module.exports = { ContactModel };
