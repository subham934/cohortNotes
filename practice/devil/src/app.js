const express = require('express');

const app = express();

app.use(express.json());

const notes = [];


app.get("/", (req, res) => {
  res.send("Hello World");
});

app.post('/notes', (req, res) => {
  const note = req.body;
  notes.push(note);
   res.status(201).json({
    message: "Note added successfully",
  });
});

app.get('/notes', (req, res) => {
  res.status(200).json({
    notes: notes,
  });
});

app.delete('/notes/:index', (req, res) => {
  const index = req.params.index;
  if (index >= 0 && index < notes.length) {
    // delete notes[req.params.index]
    notes.splice(index, 1);
    res.status(204).json({
      message: 'Note deleted successfully',
    });
  } else {
    res.status(404).json({
      message: 'Note not found',
    });
  }
});

app.patch('/notes/:index', (req, res) => {
  const index = req.params.index;
  //   const updatedNote = req.body;
  if (index >= 0 && index < notes.length) {
    notes[req.params.index].number = req.body.number;
    res.status(200).json({
      message: 'Note updated successfully',
    });
  } else {
    res.status(404).json({
      message: 'Note not found',
    });
  }
});

module.exports = app;