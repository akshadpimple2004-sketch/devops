const express = require('express');
const { run, get, all } = require('../db');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// GET /api/notes — List all notes (with optional search)
router.get('/', (req, res) => {
  try {
    const { search } = req.query;
    let notes;

    if (search && search.trim()) {
      const searchTerm = `%${search.trim()}%`;
      notes = all(
        'SELECT * FROM notes WHERE user_id = ? AND (title LIKE ? OR content LIKE ?) ORDER BY updated_at DESC',
        [req.user.id, searchTerm, searchTerm]
      );
    } else {
      notes = all(
        'SELECT * FROM notes WHERE user_id = ? ORDER BY updated_at DESC',
        [req.user.id]
      );
    }

    res.json(notes);
  } catch (err) {
    console.error('Get notes error:', err);
    res.status(500).json({ error: 'Failed to fetch notes.' });
  }
});

// GET /api/notes/:id — Get a single note
router.get('/:id', (req, res) => {
  try {
    const note = get('SELECT * FROM notes WHERE id = ? AND user_id = ?', [Number(req.params.id), req.user.id]);

    if (!note) {
      return res.status(404).json({ error: 'Note not found.' });
    }

    res.json(note);
  } catch (err) {
    console.error('Get note error:', err);
    res.status(500).json({ error: 'Failed to fetch note.' });
  }
});

// POST /api/notes — Create a new note
router.post('/', (req, res) => {
  try {
    const { title, content, color } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Title is required.' });
    }

    const result = run(
      'INSERT INTO notes (user_id, title, content, color) VALUES (?, ?, ?, ?)',
      [req.user.id, title.trim(), content || '', color || '#6c63ff']
    );

    const newNote = get('SELECT * FROM notes WHERE id = ?', [result.lastInsertRowid]);

    res.status(201).json(newNote);
  } catch (err) {
    console.error('Create note error:', err);
    res.status(500).json({ error: 'Failed to create note.' });
  }
});

// PUT /api/notes/:id — Update a note
router.put('/:id', (req, res) => {
  try {
    const { title, content, color } = req.body;

    // Verify note belongs to user
    const existing = get('SELECT * FROM notes WHERE id = ? AND user_id = ?', [Number(req.params.id), req.user.id]);
    if (!existing) {
      return res.status(404).json({ error: 'Note not found.' });
    }

    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Title is required.' });
    }

    run(
      'UPDATE notes SET title = ?, content = ?, color = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND user_id = ?',
      [title.trim(), content || '', color || existing.color, Number(req.params.id), req.user.id]
    );

    const updatedNote = get('SELECT * FROM notes WHERE id = ?', [Number(req.params.id)]);

    res.json(updatedNote);
  } catch (err) {
    console.error('Update note error:', err);
    res.status(500).json({ error: 'Failed to update note.' });
  }
});

// DELETE /api/notes/:id — Delete a note
router.delete('/:id', (req, res) => {
  try {
    const existing = get('SELECT * FROM notes WHERE id = ? AND user_id = ?', [Number(req.params.id), req.user.id]);
    if (!existing) {
      return res.status(404).json({ error: 'Note not found.' });
    }

    run('DELETE FROM notes WHERE id = ? AND user_id = ?', [Number(req.params.id), req.user.id]);

    res.json({ message: 'Note deleted successfully.' });
  } catch (err) {
    console.error('Delete note error:', err);
    res.status(500).json({ error: 'Failed to delete note.' });
  }
});

module.exports = router;
