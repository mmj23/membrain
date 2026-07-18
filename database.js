const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Use environment variable for DB path (Render) or local path
const dbPath = process.env.DB_PATH || path.join(__dirname, 'notes.db');
const db = new sqlite3.Database(dbPath);

// Initialize database
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content TEXT NOT NULL,
    tags TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

// Helper to extract hashtags from content
function extractTags(content) {
  const tagRegex = /#(\w+)/g;
  const tags = [];
  let match;
  while ((match = tagRegex.exec(content)) !== null) {
    tags.push(match[1].toLowerCase());
  }
  return [...new Set(tags)]; // Remove duplicates
}

// Database operations
const notesDB = {
  // Create a new note
  create: (content, callback) => {
    const tags = extractTags(content);
    const tagsJson = JSON.stringify(tags);
    
    db.run(
      'INSERT INTO notes (content, tags) VALUES (?, ?)',
      [content, tagsJson],
      function(err) {
        if (err) return callback(err);
        callback(null, { id: this.lastID, content, tags });
      }
    );
  },

  // Get all notes with optional search and tag filter
  getAll: (search, tag, callback) => {
    let query = 'SELECT * FROM notes WHERE 1=1';
    const params = [];

    if (search) {
      query += ' AND content LIKE ?';
      params.push(`%${search}%`);
    }

    query += ' ORDER BY created_at DESC';

    db.all(query, params, (err, rows) => {
      if (err) return callback(err);
      
      // Parse tags and filter by tag if specified
      let notes = rows.map(row => ({
        ...row,
        tags: JSON.parse(row.tags || '[]')
      }));

      if (tag) {
        notes = notes.filter(note => note.tags.includes(tag.toLowerCase()));
      }

      callback(null, notes);
    });
  },

  // Get single note by ID
  getById: (id, callback) => {
    db.get('SELECT * FROM notes WHERE id = ?', [id], (err, row) => {
      if (err) return callback(err);
      if (row) {
        row.tags = JSON.parse(row.tags || '[]');
      }
      callback(null, row);
    });
  },

  // Delete a note
  delete: (id, callback) => {
    db.run('DELETE FROM notes WHERE id = ?', [id], function(err) {
      if (err) return callback(err);
      callback(null, { deleted: this.changes > 0 });
    });
  },

  // Get all unique tags
  getAllTags: (callback) => {
    db.all('SELECT tags FROM notes', [], (err, rows) => {
      if (err) return callback(err);
      
      const allTags = new Set();
      rows.forEach(row => {
        const tags = JSON.parse(row.tags || '[]');
        tags.forEach(tag => allTags.add(tag));
      });
      
      callback(null, [...allTags].sort());
    });
  }
};

module.exports = { db, notesDB };