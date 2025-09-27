import TodoList from '@/components/TodoList';

export default function Home() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-5xl font-cursive text-center text-gray-800 mb-8">
        Todo List
      </h1>
      <TodoList />
    </div>
  );
}