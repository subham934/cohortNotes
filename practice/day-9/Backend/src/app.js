const express = require('express');
const noteModel = require('./models/note.model');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static("./public"));
/**
 * GET /api/notes
 * Fetch all notes
 */
app.get('/api/notes', async (req, res) => {
  try {
    const notes = await noteModel.find();
    res.status(200).json({
      message: 'Notes fetched successfully!!!',
      notes: notes,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch notes' });
  }
});

/**
 * POST /api/notes
 * req.body = {title, description}
 */
app.post('/api/notes', async (req, res) => {
  const { title, description } = req.body;

  try {
    const note = await noteModel.create({ title, description });
    res.status(201).json({
      message: 'Note created successfully!!!',
      note: note,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create note' });
  }
});

/**
 * DELETE /api/notes/:id
 * Delete a note by ID
 */

app.delete('/api/notes/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const note = await noteModel.findByIdAndDelete(id);
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }
    res.status(200).json({
      message: 'Note deleted successfully!!!',
      note: note,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete note' });
  }
});

/**
 * PATCH /api/notes/:id
 * Update the description of a note by ID
 * req.body = {description}
 */

app.patch('/api/notes/:id', async (req, res) => {
  const { id } = req.params;
  const { description } = req.body;

  try {
    const note = await noteModel.findByIdAndUpdate(
      id,
      { description }, // Update only the description field, we need to send description as object in the request body
      { new: true } // Return the updated document
    );

    res.status(200).json({
      message: 'Note updated successfully!!!',
      note: note,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update note' });
  }
});

// console.log(__dirname)
app.use("*name", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "/public/index.html"));
});

module.exports = app;

