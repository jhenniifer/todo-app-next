'use client';

import Link from 'next/link';

export default function Navigation() {
  // This is a placeholder. In a real app, this would come from a session.
  const isAuthenticated = true; // Set to true to match the screenshot's logged-in view
  const userEmail = 'chukwumakosisochukwa7@gmail.com';

  return (
    <header className="py-4 px-6">
      <div className="container mx-auto flex items-center justify-start space-x-6">
        <Link href="/" className="text-lg font-semibold text-gray-700 hover:text-pink-500">
          Todos
        </Link>
        <Link href="/error-test" className="text-lg font-semibold text-gray-700 hover:text-pink-500">
          Error Test
        </Link>
        {isAuthenticated && (
          <>
            <span className="text-lg text-gray-500">{userEmail}</span>
            <button className="text-lg font-semibold text-red-500 hover:text-red-700">
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}
