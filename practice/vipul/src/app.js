const express = require('express');
const noteModel = require('./models/notes.model');
const app = express();
app.use(express.json());

/**
 * POST /notes
 * Create a new user
 */

app.post('/notes', async (req, res) => {
  const { title, description } = req.body;
  try {
    const note = await noteModel.create({ title, description });
    res.status(201).json({
      message: 'Note created successfully',
      note,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * GET /notes
 * Retrieves all notes
 */
app.get('/notes', async (req, res) => {
  try {
    const notes = await noteModel.find();
    res.status(200).json({
      message: 'Notes retrieved successfully',
      notes,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = app;
