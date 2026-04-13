# 📝 Notes App — Приложение для заметок

> Современное веб-приложение для управления заметками, разработанное на **React** с использованием **Vite**. Проект демонстрирует ключевые концепции React: компоненты, пропсы, состояние, обработку событий, работу со списками и условный рендеринг.

---

## ✨ Возможности

- 📌 **Создание заметок** — добавление новых заметок с заголовком, содержимым и категорией
- ✏️ **Редактирование** — изменение существующих заметок
- 🗑️ **Удаление** — удаление заметок с подтверждением действия
- 🔍 **Поиск** — мгновенный поиск по заголовку и содержимому заметок
- 🏷️ **Фильтрация по категориям** — Работа, Учёба, Идеи, Личное, Избранное
- 🎨 **Выбор цвета** — персонализация цвета каждой заметки
- ⭐ **Избранное** — отметка важных заметок как избранных
- 💅 **Современный дизайн** — стильный интерфейс с градиентами, тенями и анимациями
- 📱 **Адаптивная вёрстка** — корректное отображение на любых устройствах

---

## 🛠️ Технологии

| Технология | Назначение |
|---|---|
| **React 18** | Библиотека для построения пользовательского интерфейса |
| **Vite** | Сборщик проекта и сервер разработки |
| **JavaScript (ES6+)** | Основной язык программирования |
| **CSS3** | Стилизация (Flexbox, Grid, анимации, медиа-запросы) |
| **HTML5** | Разметка |

---

## 📁 Структура проекта

```
notes-app/
├── public/                  # Статические файлы
├── src/
│   ├── components/          # React-компоненты
│   │   ├── NoteForm.jsx     # Форма создания/редактирования заметки
│   │   ├── NoteItem.jsx     # Карточка отдельной заметки
│   │   ├── NotesList.jsx    # Список заметок (сетка)
│   │   ├── SearchBar.jsx    # Панель поиска
│   │   └── FilterButtons.jsx# Кнопки фильтрации по категориям
│   ├── App.jsx              # Главный компонент приложения
│   ├── App.css              # Основные стили приложения
│   ├── index.css            # Глобальные стили
│   └── main.jsx             # Точка входа приложения
├── index.html               # HTML-шаблон
├── package.json             # Зависимости и скрипты
└── vite.config.js           # Конфигурация Vite
```

---

## 🚀 Установка и запуск

### Предварительные требования

- [Node.js](https://nodejs.org/) версии 16 или выше
- npm (устанавливается вместе с Node.js)

### 1. Установка зависимостей

```bash
cd notes-app
npm install
```

### 2. Запуск в режиме разработки

```bash
npm run dev
```

Приложение будет доступно по адресу: `http://localhost:5173`

### 3. Сборка для продакшена

```bash
npm run build
```

Готовые файлы будут сгенерированы в папке `dist/`.

### 4. Предпросмотр сборки

```bash
npm run preview
```

---

## 📖 Описание концепций React (для защиты)

### 🧩 Компоненты (Components)

Приложение разбито на **5 переиспользуемых компонентов**, каждый из которых отвечает за свою часть интерфейса:

| Компонент | Описание |
|---|---|
| `App` | Главный (корневой) компонент — управляет всем состоянием приложения |
| `NoteForm` | Форма для добавления и редактирования заметок |
| `NoteItem` | Отдельная карточка заметки с действиями |
| `NotesList` | Контейнер-список, отображающий массив заметок |
| `SearchBar` | Поле ввода для поиска заметок |
| `FilterButtons` | Набор кнопок для фильтрации по категориям |

Компоненты реализованы как **функциональные компоненты** — современный подход в React.

```jsx
// Пример функционального компонента
function NoteItem({ note, onDelete, onEdit, onToggleFavorite }) {
  return (
    <div className="note-item">
      <h3>{note.title}</h3>
      <p>{note.content}</p>
    </div>
  );
}
```

---

### 📬 Пропсы (Props)

**Props** — это механизм передачи данных от родительского компонента к дочернему. В приложении пропсы используются повсеместно:

- `App` → `NoteForm`: передаются функции `onAddNote`, `onUpdateNote`, объект `editingNote`
- `App` → `NotesList`: передаётся массив `notes` и функции `onDelete`, `onEdit`, `onToggleFavorite`
- `App` → `SearchBar`: передаётся `searchTerm` и `onSearchChange`
- `App` → `FilterButtons`: передаётся `activeFilter`, `onFilterChange` и `noteCounts`
- `NotesList` → `NoteItem`: каждой карточке передаётся объект `note` и функции-обработчики

```jsx
// Передача пропсов в App.jsx
<NotesList
  notes={filteredNotes}
  onDelete={deleteNote}
  onEdit={startEdit}
  onToggleFavorite={toggleFavorite}
/>
```

```jsx
// Получение пропсов в NotesList.jsx
function NotesList({ notes, onDelete, onEdit, onToggleFavorite }) {
  // используем пропсы внутри компонента
}
```

---

### 🧠 Состояние (State)

**State** — это внутренние данные компонента, при изменении которых React автоматически перерисовывает интерфейс. Используется хук `useState`.

#### Состояние в `App.jsx` (централизованное управление):

```jsx
const [notes, setNotes] = useState([]);            // массив всех заметок
const [searchTerm, setSearchTerm] = useState('');   // строка поиска
const [activeFilter, setActiveFilter] = useState('all'); // текущий фильтр
const [editingNote, setEditingNote] = useState(null);    // редактируемая заметка
```

#### Состояние в `NoteForm.jsx` (локальное):

```jsx
const [title, setTitle] = useState('');    // заголовок в форме
const [content, setContent] = useState(''); // содержимое
const [category, setCategory] = useState('personal'); // категория
const [color, setColor] = useState('#ffffff');         // цвет
```

#### Состояние в `NoteItem.jsx`:

```jsx
const [showConfirm, setShowConfirm] = useState(false); // подтверждение удаления
```

При вызове `setState` React сравнивает новые данные со старыми и обновляет только изменившиеся части DOM (**Virtual DOM**).

---

### ⚡ Обработка событий (Events)

React использует **синтетические события** — кроссбраузерную обёртку над нативными событиями.

В приложении обрабатываются следующие события:

| Событие | Где используется | Описание |
|---|---|---|
| `onSubmit` | `NoteForm` | Отправка формы (добавление/обновление заметки) |
| `onChange` | `NoteForm`, `SearchBar` | Ввод текста в поля |
| `onClick` | `NoteItem`, `FilterButtons` | Клик по кнопкам (удаление, редактирование, фильтр) |

```jsx
// Пример обработки события отправки формы
const handleSubmit = (e) => {
  e.preventDefault(); // предотвращаем перезагрузку страницы
  if (editingNote) {
    onUpdateNote({ ...editingNote, title, content, category, color });
  } else {
    onAddNote({ title, content, category, color });
  }
};

<form onSubmit={handleSubmit}>
  ...
</form>
```

---

### 📋 Списки и ключи (Lists & Keys)

Для отображения массива заметок используется метод **`map()`**, а каждому элементу присваивается уникальный **`key`** для оптимизации рендеринга:

```jsx
// NotesList.jsx
function NotesList({ notes, onDelete, onEdit, onToggleFavorite }) {
  return (
    <div className="notes-grid">
      {notes.map(note => (
        <NoteItem
          key={note.id}           // уникальный ключ для React
          note={note}
          onDelete={onDelete}
          onEdit={onEdit}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
```

**Зачем нужен `key`?** React использует ключи для эффективного обновления списка — он определяет, какие элементы были добавлены, изменены или удалены, не перерисовывая весь список целиком.

---

### 🔀 Условный рендеринг (Conditional Rendering)

Приложение активно использует условный рендеринг для отображения различных элементов в зависимости от состояния:

#### 1. Пустое состояние списка (`NotesList`):
```jsx
{notes.length === 0 ? (
  <div className="empty-state">
    <span className="empty-icon">📭</span>
    <p>Заметок пока нет</p>
  </div>
) : (
  <div className="notes-grid">
    {notes.map(note => <NoteItem key={note.id} ... />)}
  </div>
)}
```

#### 2. Переключение режима формы (`NoteForm`):
```jsx
// Кнопка меняет текст в зависимости от режима
<button type="submit">
  {editingNote ? '💾 Сохранить' : '➕ Добавить'}
</button>
```

#### 3. Иконка избранного (`NoteItem`):
```jsx
<button onClick={() => onToggleFavorite(note.id)}>
  {note.favorite ? '⭐' : '☆'}
</button>
```

#### 4. Кнопка очистки поиска (`SearchBar`):
```jsx
{searchTerm && (
  <button className="search-clear" onClick={() => onSearchChange('')}>✕</button>
)}
```

#### 5. Подтверждение удаления (`NoteItem`):
```jsx
{showConfirm ? (
  <button onClick={() => onDelete(note.id)}>Точно удалить?</button>
) : (
  <button onClick={() => setShowConfirm(true)}>🗑️</button>
)}
```

---

### 🔄 Хук useEffect

Хук `useEffect` используется в `NoteForm` для синхронизации полей формы при переключении в режим редактирования:

```jsx
useEffect(() => {
  if (editingNote) {
    setTitle(editingNote.title);
    setContent(editingNote.content);
    setCategory(editingNote.category);
    setColor(editingNote.color);
  }
}, [editingNote]); // срабатывает при изменении editingNote
```

---

## 🏗️ Архитектура приложения

```
┌──────────────────────────────────────────────┐
│                   App.jsx                    │
│  (Централизованное управление состоянием)    │
│                                              │
│  state: notes, searchTerm, activeFilter,     │
│         editingNote                          │
├───┬──────────┬──────────┬───────────┬────────┤
│   │          │          │           │        │
│   ▼          ▼          ▼           ▼        │
│ NoteForm  SearchBar  FilterBtns  NotesList   │
│                                     │        │
│                                     ▼        │
│                                  NoteItem    │
└──────────────────────────────────────────────┘
```

Данные передаются **сверху вниз** (от `App` к дочерним компонентам) через **пропсы**, а действия пользователя передаются **снизу вверх** через **функции-обработчики** (callback-функции).

---

## 📄 Лицензия

Данный проект создан в учебных целях.

---