import { useState } from 'react';
import axios from 'axios';
import { useEffect } from 'react';

const App = () => {
  const [notes, setNotes] = useState([]);

  // console.log("Hello bhai")

  function fetchNotes() {
    axios
      .get('http://localhost:3000/api/notes')
      .then((response) => {
        setNotes(response.data.notes);
        console.log(response.data.message);
      })
      .catch((error) => {
        console.error('Error fetching notes:', error);
      })
      .finally(() => {
        console.log('Fetch attempt finished');
      });
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const { title, description } = e.target.elements;
    // console.log(title, description)
    axios
      .post('http://localhost:3000/api/notes', {
        title: title.value,
        description: description.value,
      })
      .then((response) => {
        console.log(response.data.message);
        fetchNotes();
      })
      .catch((error) => {
        console.error('Error creating note:', error);
      });
    e.target.reset();
  }

  function handleDelete(noteId) {
    axios
      .delete(`http://localhost:3000/api/notes/${noteId}`)
      .then((response) => {
        console.log(response.data.message);
        fetchNotes();
      })
      .catch((error) => {
        console.error('Error deleting note:', error);
      });
  }

  return (
    <div>
      <form className="note-create-form" onSubmit={handleSubmit}>
        <input name="title" type="text" placeholder="Title" />
        <input name="description" type="text" placeholder="Description" />
        <button type="submit">Add Note</button>
      </form>

      <div className="notes">
        {notes.map((note) => (
          <div className="note" key={note._id}>
            <h3>{note.title}</h3>
            <p>{note.description}</p>
            <button
              className="note-delete-btn"
              onClick={() => handleDelete(note._id)}
              aria-label="Delete note"
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
