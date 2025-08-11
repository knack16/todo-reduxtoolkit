import { useState } from 'react';
import AddTodo from './components/AddTodo';
import Todo from './components/Todo';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 p-4">
      {/* Header */}
      <header className="text-center mb-6">
        <h1 className="text-3xl md:text-4xl font-bold text-white">📝 Redux Toolkit Todo</h1>
        <p className="text-gray-400 text-sm md:text-base mt-1">
          Manage your tasks with style
        </p>
      </header>

      {/* Main Card */}
      <main className="bg-gray-800 w-full max-w-xl rounded-2xl shadow-lg p-5 md:p-8">
        <AddTodo />
        <Todo />
      </main>
    </div>
  );
}

export default App;
