
function FilterButtons({ activeFilter, onFilterChange, noteCounts }) {
  const filters = [
    { label: '📋 Все', value: 'all' },
    { label: '⭐ Избранные', value: 'favorites' },
    { label: '💼 Работа', value: 'Работа' },
    { label: '👤 Личное', value: 'Личное' },
    { label: '📚 Учёба', value: 'Учёба' },
    { label: '💡 Идеи', value: 'Идеи' },
    { label: '📁 Другое', value: 'Другое' },
  ];

  return (
    <div className="filter-buttons">
      {filters.map((filter) => (
        <button
          key={filter.value}
          className={`filter-btn ${activeFilter === filter.value ? 'active' : ''}`}
          onClick={() => onFilterChange(filter.value)}
        >
          {filter.label}
          {noteCounts[filter.value] !== undefined && (
            <span className="filter-count">{noteCounts[filter.value]}</span>
          )}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;
