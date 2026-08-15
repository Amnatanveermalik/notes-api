const express = require('express');
const notesRouter = require('./routes/notes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to enable parsing JSON in req.body
app.use(express.json());

// Root welcome endpoint
app.get('/', (req, res) => {
  res.send('Welcome to the Notes API! Access your notes at /api/notes');
});

// Mount the notes router under /api/notes
app.use('/api/notes', notesRouter);

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});