const express = require("express");
const app = express();

app.use(express.json());

const notes = [];

app.get("/", (req, res) => {
  res.send("Hello, world!");
});

app.get("/notes", (req, res) => {
  res.send(notes);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});