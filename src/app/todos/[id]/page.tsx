'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

export default function TodoDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;

  const [todo, setTodo] = useState<Todo | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState('');

  useEffect(() => {
    if (!id) return;

    const fetchTodo = async () => {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
        if (!response.ok) {
          throw new Error('Todo not found.');
        }
        const data = await response.json();
        setTodo(data);
        setEditedTitle(data.title); // Initialize edit form
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTodo();
  }, [id]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editedTitle.trim()) return;

    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: editedTitle }),
      });

      if (!response.ok) {
        throw new Error('Failed to update todo.');
      }

      const updatedTodo = await response.json();
      setTodo(updatedTodo);
      setIsEditing(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update todo.');
    }
  };

  if (isLoading) {
    return <p className="text-center text-gray-500 mt-10">Loading todo details...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500 mt-10">Error: {error}</p>;
  }

  if (!todo) {
    return <p className="text-center text-gray-500 mt-10">Todo could not be found.</p>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white p-8 rounded-xl shadow-lg">
      {isEditing ? (
        <form onSubmit={handleUpdate}>
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            className="w-full p-3 text-2xl font-bold border-2 border-pink-400 rounded-lg mb-4"
          />
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
              Save
            </button>
            <button type="button" onClick={() => setIsEditing(false)} className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{todo.title}</h1>
          <p className="text-lg text-gray-600 mb-6">
            Status: 
            <span className={`font-semibold ${todo.completed ? 'text-green-500' : 'text-yellow-500'}`}>
              {todo.completed ? 'Completed' : 'Pending'}
            </span>
          </p>
          <button onClick={() => setIsEditing(true)} className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600">
            Edit
          </button>
        </div>
      )}

      <div className="mt-8">
        <Link href="/" className="text-pink-500 hover:text-pink-600 font-semibold">
          &larr; Back to list
        </Link>
      </div>
    </div>
  );
}
