import { useState, useEffect, useRef } from 'react';

const NOTE_COLORS = [
  { value: '#6c63ff', label: 'Purple' },
  { value: '#ff6584', label: 'Pink' },
  { value: '#00d4aa', label: 'Teal' },
  { value: '#ff8a65', label: 'Orange' },
  { value: '#42a5f5', label: 'Blue' },
  { value: '#ffca28', label: 'Yellow' },
];

export default function NoteModal({ isOpen, onClose, onSave, note }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState('#6c63ff');
  const [saving, setSaving] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      if (note) {
        setTitle(note.title || '');
        setContent(note.content || '');
        setColor(note.color || '#6c63ff');
      } else {
        setTitle('');
        setContent('');
        setColor('#6c63ff');
      }
      // Focus title input after animation
      setTimeout(() => titleRef.current?.focus(), 100);
    }
  }, [isOpen, note]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setSaving(true);
    try {
      await onSave({ title: title.trim(), content, color }, note?.id);
      onClose();
    } catch (err) {
      console.error('Save error:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleOverlayClick} id="note-modal-overlay">
      <div className="modal-card glass-strong">
        <div className="modal-header">
          <h2 className="modal-title">{note ? 'Edit Note' : 'New Note'}</h2>
          <button className="modal-close" onClick={onClose} id="modal-close-btn">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="note-title">Title</label>
            <input
              ref={titleRef}
              id="note-title"
              type="text"
              className="form-input"
              placeholder="Enter note title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="note-content">Content</label>
            <textarea
              id="note-content"
              className="form-input form-textarea"
              placeholder="Write your note here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={6}
              maxLength={5000}
            />
            <div style={{ textAlign: 'right', marginTop: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {content.length}/5000
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Color</label>
            <div className="color-picker">
              {NOTE_COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  className={`color-swatch${color === c.value ? ' active' : ''}`}
                  style={{ backgroundColor: c.value, color: c.value }}
                  onClick={() => setColor(c.value)}
                  title={c.label}
                  id={`color-${c.label.toLowerCase()}`}
                />
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!title.trim() || saving}
              id="save-note-btn"
            >
              {saving ? (
                <><div className="spinner"></div> Saving...</>
              ) : (
                note ? '💾 Update Note' : '✨ Create Note'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
