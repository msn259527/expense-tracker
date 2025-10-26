import React from 'react';
import { useAuth } from '../context/AuthProvider';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-6 py-4 flex flex-wrap justify-between items-center shadow-lg transition-all duration-300">
      {/* Logo / Title */}
      <h1 className="text-2xl md:text-3xl font-bold tracking-wide mb-2 md:mb-0 hover:scale-105 transform transition-transform duration-300" style={{ fontFamily: 'Inter, sans-serif' }}>
        Expense Tracker
      </h1>

      {/* User info and actions */}
      <div className="flex flex-wrap gap-4 items-center">
        {user ? (
          <>
            <span className="font-medium text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
              Welcome, <span className="underline">{user.email}</span>
            </span>
            <button
              onClick={logout}
              className="px-4 py-2 bg-white text-teal-600 font-semibold rounded-md hover:bg-teal-100 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
            >
              Logout
            </button>
          </>
        ) : (
          <span className="font-medium italic text-white" style={{ fontFamily: 'Inter, sans-serif' }}>
            Not logged in
          </span>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
