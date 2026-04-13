import { useState } from 'react';
import NoteForm from './components/NoteForm';
import NotesList from './components/NotesList';
import SearchBar from './components/SearchBar';
import FilterButtons from './components/FilterButtons';
import './App.css';


function App() {
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: 'Добро пожаловать!',
      content: 'Это приложение для заметок. Вы можете создавать, редактировать и удалять заметки.',
      category: 'Личное',
      color: '#bbdefb',
      isFavorite: true,
      createdAt: '06.04.2026',
    },
    {
      id: 2,
      title: 'Список дел на сегодня',
      content: 'Завершить проект по React. Подготовиться к защите.',
      category: 'Учёба',
      color: '#c8e6c9',
      isFavorite: false,
      createdAt: '06.04.2026',
    },
    {
      id: 3,
      title: 'Идея для проекта',
      content: 'Сделать приложение для управления задачами с использованием React и Firebase.',
      category: 'Идеи',
      color: '#e1bee7',
      isFavorite: true,
      createdAt: '05.04.2026',
    },
  ]);


  const [searchTerm, setSearchTerm] = useState('');

  const [activeFilter, setActiveFilter] = useState('all');

  const [editingNote, setEditingNote] = useState(null);

  const addNote = (newNote) => {
    setNotes([newNote, ...notes]);
  };

  const updateNote = (updatedNote) => {
    setNotes(notes.map((note) => (note.id === updatedNote.id ? updatedNote : note)));
    setEditingNote(null);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
    if (editingNote && editingNote.id === id) {
      setEditingNote(null);
    }
  };

  const toggleFavorite = (id) => {
    setNotes(
      notes.map((note) =>
        note.id === id ? { ...note, isFavorite: !note.isFavorite } : note
      )
    );
  };

  const startEdit = (note) => {
    setEditingNote(note);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingNote(null);
  };

  const getFilteredNotes = () => {
    let filtered = notes;

    if (activeFilter === 'favorites') {
      filtered = filtered.filter((note) => note.isFavorite);
    } else if (activeFilter !== 'all') {
      filtered = filtered.filter((note) => note.category === activeFilter);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (note) =>
          note.title.toLowerCase().includes(term) ||
          note.content.toLowerCase().includes(term)
      );
    }

    return filtered;
  };

  const filteredNotes = getFilteredNotes();

  const noteCounts = {
    all: notes.length,
    favorites: notes.filter((n) => n.isFavorite).length,
    'Работа': notes.filter((n) => n.category === 'Работа').length,
    'Личное': notes.filter((n) => n.category === 'Личное').length,
    'Учёба': notes.filter((n) => n.category === 'Учёба').length,
    'Идеи': notes.filter((n) => n.category === 'Идеи').length,
    'Другое': notes.filter((n) => n.category === 'Другое').length,
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🗒️ Мои заметки</h1>
        <span className="note-counter">
          Заметок: <strong>{notes.length}</strong>
        </span>
      </header>

      <main className="app-main">
        <aside className="sidebar">
          <NoteForm
            onAddNote={addNote}
            onUpdateNote={updateNote}
            editingNote={editingNote}
            onCancelEdit={cancelEdit}
          />
        </aside>

        <section className="content">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <FilterButtons
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            noteCounts={noteCounts}
          />

          <div className="results-info">
            {(searchTerm || activeFilter !== 'all') && (
              <p>Найдено: {filteredNotes.length}</p>
            )}
          </div>

          <NotesList
            notes={filteredNotes}
            onDelete={deleteNote}
            onEdit={startEdit}
            onToggleFavorite={toggleFavorite}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
