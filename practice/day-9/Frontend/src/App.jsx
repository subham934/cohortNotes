import { useState } from 'react';
import axios from 'axios';
import { useEffect } from 'react';

const App = () => {
  const [notes, setNotes] = useState([
    // { id: 1, title: 'Note 1', description: 'This is the first note' },
    // { id: 2, title: 'Note 2', description: 'This is the second note' },
    // { id: 3, title: 'Note 3', description: 'This is the third note' },
    // { id: 4, title: 'Note 4', description: 'This is the fourth note' },
  ]);

  useEffect(() => {
    axios.get('http://localhost:3000/api/notes').then((response) => {
      setNotes(response.data.notes);
    });
  }, []);

  return (
    <div>
      <div className="notes">
        {notes.map((note) => (
          <div className="note" key={note._id}>
            <h3>{note.title}</h3>
            <p>{note.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;