// src/components/Signup.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthProvider';

const Signup = () => {
  const { signup } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signup(email, password);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card max-w-md mx-auto mt-20 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
      <h2 className="text-2xl font-semibold mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
        Sign Up
      </h2>
      {error && <p className="text-red-500 mb-2">{error}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="input"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="input"
          required
        />
        <button
          type="submit"
          className="btn bg-primary hover:bg-primary/90 text-white font-semibold py-2 rounded-md transition-all duration-200 transform hover:scale-105"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default Signup;
