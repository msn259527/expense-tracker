import React from 'react';
import { useAuth } from './context/AuthProvider';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Signup from './components/Signup';
import AddEntry from './components/AddEntry';
import EntriesTable from './components/EntriesTable';
import ReportPanel from './components/ReportPanel';

function App() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      {!user ? (
        <div className="flex flex-col md:flex-row gap-6 justify-center mt-12 p-4">
          <Login />
          <Signup />
        </div>
      ) : (
        <div className="mt-10 max-w-4xl mx-auto flex flex-col gap-8 p-4">
          <AddEntry />
          <EntriesTable />
          <ReportPanel />
        </div>
      )}
    </div>
  );
}

export default App;
