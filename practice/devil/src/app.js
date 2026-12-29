const express = require('express');

const app = express();

app.use(express.json());

const notes = [];

app.post('/notes', (req, res) => {
  const note = req.body;
  notes.push(note);
  res.send('Note added successfully');
});

app.get('/notes', (req, res) => {
  res.json(notes);
});

app.delete('/notes/:index', (req, res) => {
  const index = req.params.index;
  if (index >= 0 && index < notes.length) {
    notes.splice(index, 1);
    // delete notes[req.params.index];
    res.send('Note deleted successfully');
  } else {
    res.status(404).send('Note not found');
  }
});

app.patch('/notes/:index', (req, res) => {
  const index = req.params.index;
  //   const updatedNote = req.body;
  if (index >= 0 && index < notes.length) {
    notes[req.params.index].number = req.body.number;
    res.send('Note updated successfully');
  } else {
    res.status(404).send('Note not found');
  }
});

module.exports = app;
