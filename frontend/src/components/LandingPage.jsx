import React, { useState } from 'react';
import API from '../utils/api';
import { BACKEND_LOGIN_USERNAME, BACKEND_LOGIN_PASSWORD } from '../utils/constants';

function LandingPage({ onSignIn }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post('/signin', {
        usernameOrEmail: username || BACKEND_LOGIN_USERNAME,
        password: password || BACKEND_LOGIN_PASSWORD,
      });

      const token = response.data.jwt;
      // Store token & current login time
      localStorage.setItem('jwt', token);
      localStorage.setItem('loginTime', Date.now().toString());
      onSignIn(token); // Notify parent component of successful sign-in
    } catch (err) {
      setError('Invalid username or password');
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-96">
      <h1 className="text-3xl font-bold justify-center">
        <span className="text-blue-700">Poli</span>
        <span className="text-red-600">tech</span>
      </h1>
        <h1 className="text-2xl font-bold mb-4">Sign In</h1>
        {error && <div className="text-red-500 mb-4">{error}</div>}
        <form onSubmit={handleSignIn}>
          <div className="mb-4">
            <label className="block text-gray-700">Username</label>
            <input
              type="text"
              className="w-full p-2 border rounded"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Password</label>
            <input
              type="password"
              className="w-full p-2 border rounded"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

export default LandingPage;