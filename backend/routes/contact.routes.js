const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

router.post('/', async (req, res) => {
  const { name, email, message } = req.body;

  try {
    const newMessage = await Contact.create({ name, email, message });

    res.status(201).json({
      message: 'Message saved',
      data: newMessage
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;