import type { TodoFilterProps, FilterType } from '../types';

export const TodoFilter = ({ currentFilter, onFilterChange, counts }: TodoFilterProps) => {
  const filters: { value: FilterType; label: string; count: number }[] = [
    { value: 'all', label: 'Toutes', count: counts.all },
    { value: 'active', label: 'Actives', count: counts.active },
    { value: 'completed', label: 'Complétées', count: counts.completed },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">
        🔍 Filtrer les tâches
      </h3>

      <div className="grid grid-cols-3 gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => onFilterChange(filter.value)}
            className={`px-4 py-3 rounded-lg font-semibold transition-all duration-300 ${
              currentFilter === filter.value
                ? 'bg-blue-500 text-white shadow-lg scale-105'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <div className="text-sm">{filter.label}</div>
            <div className={`text-2xl font-bold ${
              currentFilter === filter.value ? 'text-white' : 'text-blue-500'
            }`}>
              {filter.count}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};