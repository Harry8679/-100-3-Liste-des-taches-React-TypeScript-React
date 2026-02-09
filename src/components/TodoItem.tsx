import type { TodoItemProps } from '../types';

export const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div
      className={`group flex items-center gap-3 p-4 rounded-lg border-2 transition-all duration-300 ${
        todo.completed
          ? 'bg-gray-50 border-gray-300'
          : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-md'
      }`}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 transition-all duration-300 ${
          todo.completed
            ? 'bg-green-500 border-green-500'
            : 'border-gray-300 hover:border-blue-500'
        } flex items-center justify-center`}
      >
        {todo.completed && (
          <svg
            className="w-4 h-4 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
      </button>

      {/* Texte */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-gray-800 transition-all duration-300 ${
            todo.completed
              ? 'line-through text-gray-500'
              : 'text-gray-800'
          }`}
        >
          {todo.text}
        </p>
        <p className="text-xs text-gray-400 mt-1">
          {formatDate(todo.createdAt)}
        </p>
      </div>

      {/* Bouton supprimer */}
      <button
        onClick={() => onDelete(todo.id)}
        className="flex-shrink-0 w-8 h-8 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100 flex items-center justify-center"
        title="Supprimer"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </button>
    </div>
  );
};