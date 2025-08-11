import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todo/todoSlice';

function AddTodo() {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();

  const addTodoHandler = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;
    dispatch(addTodo(input));
    setInput('');
  };

  return (
    <form 
      onSubmit={addTodoHandler} 
      className="flex flex-col sm:flex-row sm:space-x-3 space-y-3 sm:space-y-0 mb-6"
    >
      <input
        type="text"
        className="flex-1 bg-gray-700 rounded-lg border border-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 text-base outline-none text-gray-100 py-2 px-4 transition-colors duration-200 ease-in-out"
        placeholder="Enter a todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button 
        type="submit" 
        className="w-full sm:w-auto text-white bg-indigo-500 border-0 py-2 px-6 hover:bg-indigo-600 rounded-lg text-lg transition-colors duration-200"
      >
        Add Todo
      </button>
    </form>
  );
}

export default AddTodo;
