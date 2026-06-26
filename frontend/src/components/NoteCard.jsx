export default function NoteCard({ note, onEdit, onDelete, index }) {
  const accentColors = {
    '#6c63ff': 'linear-gradient(135deg, #6c63ff, #a855f7)',
    '#ff6584': 'linear-gradient(135deg, #ff6584, #ff8a65)',
    '#00d4aa': 'linear-gradient(135deg, #00d4aa, #00bcd4)',
    '#ff8a65': 'linear-gradient(135deg, #ff8a65, #ffca28)',
    '#42a5f5': 'linear-gradient(135deg, #42a5f5, #6c63ff)',
    '#ffca28': 'linear-gradient(135deg, #ffca28, #ff8a65)',
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit(note);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    onDelete(note);
  };

  return (
    <div
      className="note-card"
      style={{
        '--card-accent': accentColors[note.color] || accentColors['#6c63ff'],
        animationDelay: `${(index || 0) * 0.05}s`,
      }}
      onClick={() => onEdit(note)}
      id={`note-card-${note.id}`}
    >
      <h3 className="note-card-title">{note.title}</h3>
      <p className="note-card-content">{note.content || 'No content'}</p>
      <div className="note-card-footer">
        <span className="note-card-date">{formatDate(note.updated_at)}</span>
        <div className="note-card-actions">
          <button
            className="btn btn-ghost btn-icon"
            onClick={handleEdit}
            title="Edit note"
            id={`edit-note-${note.id}`}
          >
            ✏️
          </button>
          <button
            className="btn btn-ghost btn-icon"
            onClick={handleDelete}
            title="Delete note"
            id={`delete-note-${note.id}`}
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}
