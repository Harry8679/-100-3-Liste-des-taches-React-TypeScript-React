import { useState } from 'react';
import type { FormEvent } from 'react';
import type{ TodoFormProps } from '../types';

export const TodoForm = ({ onAdd }: TodoFormProps) => {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!input.trim()) {
      setError('La tâche ne peut pas être vide');
      return;
    }

    if (input.trim().length < 3) {
      setError('La tâche doit contenir au moins 3 caractères');
      return;
    }

    onAdd(input);
    setInput('');
    setError('');
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    if (error) setError('');
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">
        ➕ Ajouter une tâche
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <input
            type="text"
            value={input}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="Que devez-vous faire ?"
            className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
              error
                ? 'border-red-500 focus:border-red-600'
                : 'border-gray-300 focus:border-blue-500'
            } outline-none`}
            maxLength={100}
          />
          
          {error && (
            <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
              <span>⚠️</span>
              {error}
            </p>
          )}

          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-gray-500">
              {input.length}/100 caractères
            </span>
            <span className="text-xs text-gray-500">
              {input.trim().length >= 3 ? '✓ Valide' : '✗ Min 3 caractères'}
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={!input.trim() || input.trim().length < 3}
          className="w-full px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          Ajouter la tâche
        </button>
      </form>
    </div>
  );
};