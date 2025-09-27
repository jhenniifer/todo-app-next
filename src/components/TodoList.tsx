'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';

type Todo = {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
};

function AddTodoModal({ isOpen, onClose, onAddTodo }: { isOpen: boolean; onClose: () => void; onAddTodo: (title: string) => void; }) {
  const [title, setTitle] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTodo(title);
    setTitle('');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Add a New Todo</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What do you need to do?"
            className="w-full p-3 border-2 border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-pink-400 focus:border-transparent transition mb-4"
          />
          <div className="flex justify-end gap-4">
            <button type="button" onClick={onClose} className="px-6 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition">
              Cancel
            </button>
            <button type="submit" className="px-6 py-2 bg-pink-500 text-white font-semibold rounded-lg shadow-md hover:bg-pink-600 transition">
              Add Todo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchTodos = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setTodos(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred while fetching todos.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTodos();
  }, []);

  const handleAddTodo = (title: string) => {
    const newTodo = {
      id: Date.now(), // Fake ID for optimistic update
      userId: 1,
      title,
      completed: false,
    };
    setTodos([newTodo, ...todos]);
    setIsModalOpen(false);
    // Note: JSONPlaceholder add is faked, so we don't need a real API call.
  };

  const handleDeleteTodo = (id: number) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const filteredTodos = useMemo(() => {
    return todos
      .filter(todo => statusFilter === 'all' || (statusFilter === 'completed' ? todo.completed : !todo.completed))
      .filter(todo => todo.title.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [todos, searchTerm, statusFilter]);

  const totalPages = Math.ceil(filteredTodos.length / itemsPerPage);
  const paginatedTodos = filteredTodos.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <>
      <AddTodoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAddTodo={handleAddTodo} />
      
      <div className="bg-white/60 backdrop-blur-lg p-6 rounded-2xl shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <input
            type="text"
            placeholder="Search by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="md:col-span-2 w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-pink-400 focus:border-transparent transition"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-pink-400 focus:border-transparent transition"
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="incomplete">Incomplete</option>
          </select>
        </div>

        <button onClick={() => setIsModalOpen(true)} className="w-full mb-6 px-6 py-3 bg-pink-500 text-white font-semibold rounded-lg shadow-md hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 transition">
          + Add a New Todo
        </button>

        {isLoading && <p className="text-center text-gray-500 py-8">Loading Todos...</p>}
        {error && <p className="text-center text-red-500 py-8">Error: {error}</p>}

        {!isLoading && !error && (
          <div className="overflow-x-auto">
            <ul className="min-w-full divide-y divide-gray-200">
              {paginatedTodos.map((todo) => (
                <li key={todo.id} className="flex items-center justify-between py-4 px-2 hover:bg-gray-50/50 rounded-lg">
                  <div className="flex-1 min-w-0">
                    <p className="text-lg font-medium text-gray-800 truncate">{todo.title}</p>
                  </div>
                  <div className="flex items-center space-x-2 md:space-x-4 ml-4">
                    <span className={`px-2.5 py-1 text-xs font-bold rounded-full uppercase tracking-wider ${todo.completed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {todo.completed ? 'Completed' : 'Incomplete'}
                    </span>
                    <Link href={`/todos/${todo.id}`} className="p-2 text-gray-400 hover:text-blue-500 rounded-full hover:bg-blue-100 transition" title="View">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                    </Link>
                    <button className="p-2 text-gray-400 hover:text-purple-500 rounded-full hover:bg-purple-100 transition" title="Edit">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z"></path></svg>
                    </button>
                    <button onClick={() => handleDeleteTodo(todo.id)} className="p-2 text-gray-400 hover:text-red-500 rounded-full hover:bg-red-100 transition" title="Delete">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {!isLoading && !error && totalPages > 1 && (
          <div className="flex items-center justify-center mt-6">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-1 mx-1 border rounded-lg disabled:opacity-50 hover:bg-gray-100 transition">
              &larr;
            </button>
            <span className="px-3 py-1 text-gray-600">
              Page {currentPage} of {totalPages}
            </span>
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className="px-3 py-1 mx-1 border rounded-lg disabled:opacity-50 hover:bg-gray-100 transition">
              &rarr;
            </button>
          </div>
        )}
      </div>
    </>
  );
}
