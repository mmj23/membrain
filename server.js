const express = require('express');
const cors = require('cors');
const path = require('path');
const { notesDB } = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Health check for Render
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes

// Get all notes (with optional search and tag filter)
app.get('/api/notes', (req, res) => {
  const { search, tag } = req.query;
  
  notesDB.getAll(search, tag, (err, notes) => {
    if (err) {
      console.error('Error fetching notes:', err);
      return res.status(500).json({ error: 'Failed to fetch notes' });
    }
    res.json(notes);
  });
});

// Create a new note
app.post('/api/notes', (req, res) => {
  const { content } = req.body;
  
  if (!content || content.trim() === '') {
    return res.status(400).json({ error: 'Content is required' });
  }
  
  notesDB.create(content, (err, note) => {
    if (err) {
      console.error('Error creating note:', err);
      return res.status(500).json({ error: 'Failed to create note' });
    }
    res.status(201).json(note);
  });
});

// Get a single note by ID
app.get('/api/notes/:id', (req, res) => {
  const { id } = req.params;
  
  notesDB.getById(id, (err, note) => {
    if (err) {
      console.error('Error fetching note:', err);
      return res.status(500).json({ error: 'Failed to fetch note' });
    }
    if (!note) {
      return res.status(404).json({ error: 'Note not found' });
    }
    res.json(note);
  });
});

// Delete a note
app.delete('/api/notes/:id', (req, res) => {
  const { id } = req.params;
  
  notesDB.delete(id, (err, result) => {
    if (err) {
      console.error('Error deleting note:', err);
      return res.status(500).json({ error: 'Failed to delete note' });
    }
    if (!result.deleted) {
      return res.status(404).json({ error: 'Note not found' });
    }
    res.json({ message: 'Note deleted successfully' });
  });
});

// Get all unique tags
app.get('/api/tags', (req, res) => {
  notesDB.getAllTags((err, tags) => {
    if (err) {
      console.error('Error fetching tags:', err);
      return res.status(500).json({ error: 'Failed to fetch tags' });
    }
    res.json(tags);
  });
});

// Serve the main app
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, HOST, () => {
  console.log(`🧠 Membrain running on http://${HOST}:${PORT}`);
  console.log(`💾 Neural storage: SQLite (notes.db)`);
});