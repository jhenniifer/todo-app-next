'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // We'll add authentication logic here later
    console.log('Logging in with:', { email, password });
    alert('Login functionality is not yet implemented.');
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-xl shadow-lg">
      <h1 className="text-3xl font-cursive text-center text-pink-500 mb-6">
        Welcome Back!
      </h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full p-3 border-2 border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-pink-400 focus:border-transparent transition"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 block w-full p-3 border-2 border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-pink-400 focus:border-transparent transition"
          />
        </div>

        <div>
          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-white font-semibold bg-pink-500 hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 transition"
          >
            Sign In
          </button>
        </div>
      </form>
      <p className="mt-8 text-center text-sm text-gray-600">
        Not a member yet?{' '}
        <Link href="/register" className="font-medium text-pink-500 hover:text-pink-600">
          Sign up here
        </Link>
      </p>
    </div>
  );
}
