import NoteItem from './NoteItem';

function NotesList({ notes, onDelete, onEdit, onToggleFavorite }) {
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <h3>Заметок не найдено</h3>
        <p>Создайте первую заметку или измените параметры поиска</p>
      </div>
    );
  }

  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onDelete={onDelete}
          onEdit={onEdit}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default NotesList;
