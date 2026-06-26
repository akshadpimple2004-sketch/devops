import { useState, useEffect, useCallback } from 'react';
import { notesAPI } from '../api';
import Navbar from '../components/Navbar';
import NoteCard from '../components/NoteCard';
import NoteModal from '../components/NoteModal';

export default function DashboardPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchNotes = useCallback(async () => {
    try {
      const data = await notesAPI.getAll(search);
      setNotes(data);
    } catch (err) {
      console.error('Failed to fetch notes:', err);
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    const debounce = setTimeout(() => {
      fetchNotes();
    }, 300);
    return () => clearTimeout(debounce);
  }, [fetchNotes]);

  const handleSave = async (noteData, noteId) => {
    try {
      if (noteId) {
        await notesAPI.update(noteId, noteData.title, noteData.content, noteData.color);
        showToast('Note updated successfully!');
      } else {
        await notesAPI.create(noteData.title, noteData.content, noteData.color);
        showToast('Note created successfully!');
      }
      fetchNotes();
    } catch (err) {
      showToast(err.message, 'error');
      throw err;
    }
  };

  const handleDelete = async (note) => {
    setDeleteConfirm(note);
  };

  const confirmDelete = async () => {
    if (!deleteConfirm) return;
    try {
      await notesAPI.delete(deleteConfirm.id);
      showToast('Note deleted successfully!');
      setDeleteConfirm(null);
      fetchNotes();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleEdit = (note) => {
    setEditingNote(note);
    setModalOpen(true);
  };

  const handleNewNote = () => {
    setEditingNote(null);
    setModalOpen(true);
  };

  return (
    <>
      <Navbar />

      <main className="dashboard">
        <div className="dashboard-header">
          <h1 className="dashboard-title">📋 My Notes</h1>
          <div className="dashboard-actions">
            <div className="search-container">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Search notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                id="search-notes"
              />
            </div>
            <button
              className="btn btn-primary"
              onClick={handleNewNote}
              id="new-note-btn"
            >
              ＋ New Note
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="spinner" style={{ width: 40, height: 40, borderWidth: 3 }}></div>
          </div>
        ) : notes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              {search ? '🔍' : '📝'}
            </div>
            <h2 className="empty-state-title">
              {search ? 'No notes found' : 'No notes yet'}
            </h2>
            <p className="empty-state-text">
              {search
                ? `No notes match "${search}". Try a different search term.`
                : 'Create your first note to get started!'}
            </p>
            {!search && (
              <button className="btn btn-primary btn-lg" onClick={handleNewNote} id="create-first-note-btn">
                ✨ Create Your First Note
              </button>
            )}
          </div>
        ) : (
          <div className="notes-grid">
            {notes.map((note, index) => (
              <NoteCard
                key={note.id}
                note={note}
                index={index}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>

      {/* Create/Edit Modal */}
      <NoteModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingNote(null);
        }}
        onSave={handleSave}
        note={editingNote}
      />

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)} id="delete-confirm-overlay">
          <div className="modal-card glass-strong" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">🗑️ Delete Note</h2>
              <button className="modal-close" onClick={() => setDeleteConfirm(null)}>✕</button>
            </div>
            <p className="confirm-text">
              Are you sure you want to delete <strong>"{deleteConfirm.title}"</strong>? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setDeleteConfirm(null)}>
                Cancel
              </button>
              <button className="btn btn-danger" onClick={confirmDelete} id="confirm-delete-btn">
                🗑️ Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className={`toast toast-${toast.type}`} id="toast-notification">
          {toast.message}
        </div>
      )}
    </>
  );
}
