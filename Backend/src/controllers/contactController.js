const ContactModel = require("../models/Contact");

// Public: मेसेज पाठवणे
async function sendMessage(req, res) {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    const newMsg = await ContactModel.create({
      name,
      email,
      subject: subject || "General Inquiry",
      message,
    });

    res.status(201).json({
      message: "Message sent successfully! We will contact you soon.",
      contact: newMsg,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

// Admin: सगळे मेसेजेस पाहणे
async function getAllMessages(req, res) {
  try {
    const messages = await ContactModel.find().sort({ createdAt: -1 });
    res.status(200).json({ messages });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

// Admin: मेसेज delete करणे
async function deleteMessage(req, res) {
  try {
    await ContactModel.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Message deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}

module.exports = { sendMessage, getAllMessages, deleteMessage };