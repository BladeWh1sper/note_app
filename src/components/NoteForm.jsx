import { useState, useEffect } from 'react';


function NoteForm({ onAddNote, onUpdateNote, editingNote, onCancelEdit }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Личное');
  const [color, setColor] = useState('#fff9c4');

  const categories = ['Личное', 'Работа', 'Учёба', 'Идеи', 'Другое'];

  const colors = [
    { value: '#fff9c4', label: 'Жёлтый' },
    { value: '#c8e6c9', label: 'Зелёный' },
    { value: '#bbdefb', label: 'Голубой' },
    { value: '#f8bbd0', label: 'Розовый' },
    { value: '#e1bee7', label: 'Фиолетовый' },
    { value: '#ffe0b2', label: 'Оранжевый' },
  ];

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
      setCategory(editingNote.category);
      setColor(editingNote.color);
    } else {
      setTitle('');
      setContent('');
      setCategory('Личное');
      setColor('#fff9c4');
    }
  }, [editingNote]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) return;

    if (editingNote) {
      onUpdateNote({
        ...editingNote,
        title: title.trim(),
        content: content.trim(),
        category,
        color,
      });
    } else {
      onAddNote({
        id: Date.now(),
        title: title.trim(),
        content: content.trim(),
        category,
        color,
        isFavorite: false,
        createdAt: new Date().toLocaleDateString('ru-RU'),
      });
    }

    setTitle('');
    setContent('');
    setCategory('Личное');
    setColor('#fff9c4');
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h2>{editingNote ? '✏️ Редактировать заметку' : '📝 Новая заметка'}</h2>

      <input
        type="text"
        placeholder="Заголовок..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="form-input"
        maxLength={100}
      />

      <textarea
        placeholder="Содержание заметки..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="form-textarea"
        rows={4}
      />

      <div className="form-options">
        <div className="form-group">
          <label>Категория:</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="form-select"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Цвет:</label>
          <div className="color-picker">
            {colors.map((c) => (
              <button
                key={c.value}
                type="button"
                className={`color-btn ${color === c.value ? 'active' : ''}`}
                style={{ backgroundColor: c.value }}
                onClick={() => setColor(c.value)}
                title={c.label}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingNote ? 'Сохранить' : 'Добавить'}
        </button>

        {editingNote && (
          <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
            Отмена
          </button>
        )}
      </div>
    </form>
  );
}

export default NoteForm;
