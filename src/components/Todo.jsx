import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeTodo, editTodo } from '../features/todo/todoSlice';

function Todo() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const startEditing = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id) => {
    if (editText.trim() !== '') {
      dispatch(editTodo({ id, text: editText }));
    }
    setEditId(null);
    setEditText('');
  };

  return (
    <ul className="mt-6 space-y-3">
      {todos.length > 0 ? (
        todos.map((todo) => (
          <li
            key={todo.id}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-gray-800 text-gray-100 px-4 py-3 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            {editId === todo.id ? (
              <div className="flex w-full space-x-2 mb-3 sm:mb-0">
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-3 py-1 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  onClick={() => saveEdit(todo.id)}
                  className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm transition-colors duration-200"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditId(null)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-lg text-sm transition-colors duration-200"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <span className="flex-1 break-words">{todo.text}</span>
                <div className="mt-3 sm:mt-0 flex space-x-2">
                  <button
                    onClick={() => startEditing(todo)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-sm transition-colors duration-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => dispatch(removeTodo(todo.id))}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm transition-colors duration-200"
                  >
                    ✕
                  </button>
                </div>
              </>
            )}
          </li>
        ))
      ) : (
        <p className="text-gray-500 text-center mt-4">No todos yet. Add one above!</p>
      )}
    </ul>
  );
}

export default Todo;
