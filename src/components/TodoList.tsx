import type { TodoListProps } from '../types';
import { useTodos } from '../hooks/useTodos';
import { TodoForm } from './TodoForm';
import { TodoItem } from './TodoItem';
import { TodoFilter } from './TodoFilter';
import { TodoStats } from './TodoStats';

export const TodoList = ({ initialTodos = [] }: TodoListProps) => {
  const {
    todos,
    // allTodos,
    filter,
    stats,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    clearAll,
    setFilter,
  } = useTodos(initialTodos);

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Liste de Tâches
        </h2>
        <p className="text-gray-600">Projet 3/100 • Gestion de listes avec React</p>
      </div>

      {/* Grille principale */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Colonne gauche - Formulaire et Filtres */}
        <div className="space-y-6">
          <TodoForm onAdd={addTodo} />
          
          <TodoFilter
            currentFilter={filter}
            onFilterChange={setFilter}
            counts={{
              all: stats.total,
              active: stats.active,
              completed: stats.completed,
            }}
          />

          {/* Actions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              ⚡ Actions rapides
            </h3>
            <div className="space-y-2">
              <button
                onClick={clearCompleted}
                disabled={stats.completed === 0}
                className="w-full px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Effacer les complétées ({stats.completed})
              </button>
              <button
                onClick={clearAll}
                disabled={stats.total === 0}
                className="w-full px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Tout supprimer
              </button>
            </div>
          </div>
        </div>

        {/* Colonne droite - Liste des tâches */}
        <div className="lg:col-span-2 space-y-6">
          {/* Statistiques */}
          <TodoStats
            total={stats.total}
            active={stats.active}
            completed={stats.completed}
            completionRate={stats.completionRate}
          />

          {/* Liste */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              📋 Mes tâches
            </h3>

            {todos.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">
                  {filter === 'completed' ? '🎉' : '📝'}
                </div>
                <p className="text-gray-500">
                  {filter === 'completed'
                    ? 'Aucune tâche complétée'
                    : filter === 'active'
                    ? 'Aucune tâche active'
                    : 'Aucune tâche pour le moment'}
                </p>
                <p className="text-gray-400 text-sm mt-2">
                  {filter === 'all' && 'Ajoutez votre première tâche ci-dessus'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {todos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};