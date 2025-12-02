import { useEffect, useState,  } from 'react'
import './App.css'

function App() {
   const [title, setTitle] = useState('');
   const [content, setContent] = useState('');
   const [notes, setNotes] = useState([]);

   useEffect(() => {
    try{
    const storeNotes = localStorage.getItem('notes');
    if (storeNotes) {
      setNotes(JSON.parse(storeNotes));
    }
   } catch (error) {
    console.error("Failed to parse notes from localStorage:", error);
    localStorage.removeItem('notes'); // optional: clear corrupted data
  }
 }, []);

   useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
   }, [notes]);

   const handleAddNote = () => {
    if (title.trim() === '' || content.trim() === '')return;

    const newNote = {
      id: Date.now(),
      title,
      content
    };

    setNotes([newNote, ...notes]);
    setTitle('');
    setContent('');
   };

   const handleDelete = (id) => {
    const updatedNotes = notes.filter(note => note.id !== id);
    setNotes(updatedNotes);
   };

  return (
   <div style={{ padding: '20px'}}>
      <h2>📝 My Notes App</h2>

      <div>
        <input type="text" placeholder='Enter Title'
        value={title}
        onChange={(e) => setTitle(e.target.value)} />
        <br />
        <br />
        
        <textarea placeholder='Enter Note Content' value={content}
          onChange={(e) => setContent(e.target.value)}>
        </textarea> <br /><br />

        <button onClick={handleAddNote}>Add Note</button>
      </div>

      <hr />

      <h3>All Notes</h3>

      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <strong>{note.title}</strong> <br />
            <span>{note.content}</span> <br />
            <button onClick={() => handleDelete(note.id)}>🗑️ Delete</button>
          </li>
        ))}
      </ul>

   </div>
  );
}

export default App
