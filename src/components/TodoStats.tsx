import type { TodoStatsProps } from '../types';

export const TodoStats = ({ total, active, completed, completionRate }: TodoStatsProps) => {
  return (
    <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-lg p-6 text-white">
      <h3 className="text-lg font-bold mb-4">📊 Statistiques</h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total */}
        <div className="bg-white/20 rounded-lg p-4 text-center">
          <div className="text-3xl font-bold">{total}</div>
          <div className="text-xs opacity-90 mt-1">Total</div>
        </div>

        {/* Actives */}
        <div className="bg-white/20 rounded-lg p-4 text-center">
          <div className="text-3xl font-bold">{active}</div>
          <div className="text-xs opacity-90 mt-1">Actives</div>
        </div>

        {/* Complétées */}
        <div className="bg-white/20 rounded-lg p-4 text-center">
          <div className="text-3xl font-bold">{completed}</div>
          <div className="text-xs opacity-90 mt-1">Complétées</div>
        </div>

        {/* Taux */}
        <div className="bg-white/20 rounded-lg p-4 text-center">
          <div className="text-3xl font-bold">{completionRate.toFixed(0)}%</div>
          <div className="text-xs opacity-90 mt-1">Complétés</div>
        </div>
      </div>

      {/* Barre de progression */}
      <div className="mt-6">
        <div className="flex justify-between text-xs mb-2">
          <span>Progression</span>
          <span>{completionRate.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-white transition-all duration-500 rounded-full"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>
    </div>
  );
};