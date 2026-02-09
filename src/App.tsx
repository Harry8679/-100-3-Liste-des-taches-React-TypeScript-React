import { TodoList } from './components/TodoList';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            📝 Todo List
          </h1>
          <p className="text-gray-600 text-lg mb-2">
            Projet 3/100 • React + TypeScript + Array State
          </p>
          <p className="text-gray-500 text-sm">
            Maîtrise la gestion des listes avec map(), filter() et key props
          </p>
        </div>

        {/* Todo List */}
        <TodoList />

        {/* Section explicative */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            📚 Concepts React abordés
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Array State */}
            <div className="bg-blue-50 rounded-lg p-4">
              <h3 className="font-semibold text-blue-700 mb-3 flex items-center gap-2">
                <span>📦</span>
                Array State Management
              </h3>
              <div className="text-sm text-gray-700 space-y-2">
                <div>• State avec tableaux</div>
                <div>• Immutabilité des arrays</div>
                <div>• Ajout avec spread operator</div>
                <div>• Suppression avec filter()</div>
              </div>
              <div className="mt-3 bg-white rounded p-2 font-mono text-xs">
                setTodos([...todos, newTodo])
              </div>
            </div>

            {/* Map & Key */}
            <div className="bg-green-50 rounded-lg p-4">
              <h3 className="font-semibold text-green-700 mb-3 flex items-center gap-2">
                <span>🔑</span>
                Map & Key Props
              </h3>
              <div className="text-sm text-gray-700 space-y-2">
                <div>• Rendu de listes avec map()</div>
                <div>• Importance de la key prop</div>
                <div>• Keys uniques et stables</div>
                <div>• Performance du rendu</div>
              </div>
              <div className="mt-3 bg-white rounded p-2 font-mono text-xs">
                {'todos.map(t => <Item key={t.id} />)'}
              </div>
            </div>

            {/* Controlled Inputs */}
            <div className="bg-purple-50 rounded-lg p-4">
              <h3 className="font-semibold text-purple-700 mb-3 flex items-center gap-2">
                <span>📝</span>
                Controlled Inputs
              </h3>
              <div className="text-sm text-gray-700 space-y-2">
                <div>• Formulaires contrôlés</div>
                <div>• Validation en temps réel</div>
                <div>• Gestion de la soumission</div>
                <div>• Réinitialisation du form</div>
              </div>
              <div className="mt-3 bg-white rounded p-2 font-mono text-xs">
                {'<input value={val} onChange={...} />'}
              </div>
            </div>

            {/* useMemo */}
            <div className="bg-orange-50 rounded-lg p-4">
              <h3 className="font-semibold text-orange-700 mb-3 flex items-center gap-2">
                <span>⚡</span>
                useMemo & Filter
              </h3>
              <div className="text-sm text-gray-700 space-y-2">
                <div>• Optimisation avec useMemo</div>
                <div>• Filtrage de données</div>
                <div>• Calculs dérivés</div>
                <div>• Éviter re-calculs inutiles</div>
              </div>
              <div className="mt-3 bg-white rounded p-2 font-mono text-xs">
                useMemo(() =&gt; filter(todos), [todos])
              </div>
            </div>
          </div>
        </div>

        {/* Code Examples */}
        <div className="mt-8 bg-gray-900 rounded-xl shadow-lg p-6 text-white">
          <h3 className="text-xl font-bold mb-4">💻 Exemples de code</h3>
          
          <div className="space-y-4">
            {/* Example 1 */}
            <div>
              <div className="text-sm text-gray-400 mb-2">1. Ajouter un élément au tableau</div>
              <pre className="bg-gray-800 rounded p-3 overflow-x-auto text-sm">
                <code>{`// ❌ Mutation directe (MAUVAIS)
todos.push(newTodo);

// ✅ Spread operator (BON)
setTodos([newTodo, ...todos]);

// ✅ Concat (BON aussi)
setTodos(todos.concat(newTodo));`}</code>
              </pre>
            </div>

            {/* Example 2 */}
            <div>
              <div className="text-sm text-gray-400 mb-2">2. Supprimer un élément</div>
              <pre className="bg-gray-800 rounded p-3 overflow-x-auto text-sm">
                <code>{`// ❌ Mutation (MAUVAIS)
const index = todos.findIndex(t => t.id === id);
todos.splice(index, 1);

// ✅ Filter (BON)
setTodos(todos.filter(t => t.id !== id));`}</code>
              </pre>
            </div>

            {/* Example 3 */}
            <div>
              <div className="text-sm text-gray-400 mb-2">3. Modifier un élément</div>
              <pre className="bg-gray-800 rounded p-3 overflow-x-auto text-sm">
                <code>{`// ✅ Map pour modifier
setTodos(todos.map(todo =>
  todo.id === id 
    ? { ...todo, completed: !todo.completed }
    : todo
));`}</code>
              </pre>
            </div>

            {/* Example 4 */}
            <div>
              <div className="text-sm text-gray-400 mb-2">4. Rendu de liste avec map()</div>
              <pre className="bg-gray-800 rounded p-3 overflow-x-auto text-sm">
                <code>{`{todos.map((todo) => (
  <TodoItem 
    key={todo.id}  // ⚠️ Key unique OBLIGATOIRE
    todo={todo}
    onToggle={toggleTodo}
  />
))}`}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Next Project */}
        <div className="mt-8 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl shadow-lg p-6 text-white">
          <h3 className="text-xl font-bold mb-2">🚀 Prochaine étape</h3>
          <p className="mb-4">
            Projet 4 : Galerie d'Images (Props drilling, conditional rendering)
          </p>
          <button className="px-6 py-2 bg-white text-green-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Voir le projet suivant →
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;