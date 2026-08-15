let notes = [
  { id: 1, title: 'Learn Express', content: 'Build a REST API' },
  { id: 2, title: 'Test API', content: 'Use Postman to send HTTP requests' }
];

let nextId = 3;

// Handles GET /api/notes
exports.getAllNotes = (req, res) => {
  res.status(200).json(notes);
};

// Handles GET /api/notes/:id
exports.getNoteById = (req, res) => {
  const id = parseInt(req.params.id);
  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }

  res.status(200).json(note);
};

// Handles POST /api/notes
exports.createNote = (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }

  const newNote = { id: nextId++, title, content };
  notes.push(newNote); // Adds new note to in-memory array

  res.status(201).json(newNote);
};

// Handles PUT /api/notes/:id
exports.updateNote = (req, res) => {
  const id = parseInt(req.params.id);
  const { title, content } = req.body;

  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }

  if (!title && !content) {
    return res.status(400).json({ error: 'Provide title or content to update' });
  }

  if (title) note.title = title;
  if (content) note.content = content;

  res.status(200).json(note);
};

// Handles DELETE /api/notes/:id
exports.deleteNote = (req, res) => {
  const id = parseInt(req.params.id);
  const noteIndex = notes.findIndex((n) => n.id === id);

  if (noteIndex === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }

  notes.splice(noteIndex, 1); // Removes note from in-memory array
  res.status(200).json({ message: `Note ${id} deleted successfully` });
};