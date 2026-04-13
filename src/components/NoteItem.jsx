import { useState } from 'react';

function NoteItem({ note, onDelete, onEdit, onToggleFavorite }) {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = () => {
    if (showConfirm) {
      onDelete(note.id);
      setShowConfirm(false);
    } else {
      setShowConfirm(true);
      setTimeout(() => setShowConfirm(false), 3000);
    }
  };

  return (
    <div className="note-item" style={{ backgroundColor: note.color }}>
      <div className="note-header">
        <span className="note-category">{note.category}</span>
        <span className="note-date">{note.createdAt}</span>
      </div>

      <h3 className="note-title">{note.title}</h3>

      <p className="note-content">{note.content}</p>

      <div className="note-actions">
        <button
          className={`action-btn favorite-btn ${note.isFavorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite(note.id)}
          title={note.isFavorite ? 'Убрать из избранного' : 'В избранное'}
        >
          {note.isFavorite ? '⭐' : '☆'}
        </button>

        <button
          className="action-btn edit-btn"
          onClick={() => onEdit(note)}
          title="Редактировать"
        >
          ✏️
        </button>

        <button
          className={`action-btn delete-btn ${showConfirm ? 'confirm' : ''}`}
          onClick={handleDelete}
          title={showConfirm ? 'Нажмите ещё раз для подтверждения' : 'Удалить'}
        >
          {showConfirm ? '✓ Точно?' : '🗑️'}
        </button>
      </div>
    </div>
  );
}

export default NoteItem;
