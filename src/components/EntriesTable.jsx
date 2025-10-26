import React, { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, query, where, onSnapshot, deleteDoc, doc, orderBy } from 'firebase/firestore';
import { useAuth } from '../context/AuthProvider';
import { format } from 'date-fns';

const EntriesTable = () => {
  const { user } = useAuth();
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'entries'),
      where('uid', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setEntries(data);
    });

    return () => unsubscribe();
  }, [user]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      await deleteDoc(doc(db, 'entries', id));
    }
  };

  return (
    <div className="card mt-6 overflow-x-auto max-w-4xl mx-auto p-4 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
      <h2 className="text-2xl font-semibold mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
        Your Entries
      </h2>

      {entries.length === 0 ? (
        <p className="text-gray-500">No entries yet.</p>
      ) : (
        <table className="min-w-full border-collapse table-auto">
          <thead>
            <tr className="bg-gray-100">
              {['Type', 'Amount', 'Category', 'Description', 'Date', 'Actions'].map((th) => (
                <th
                  key={th}
                  className="border-b border-gray-200 px-4 py-2 text-left text-gray-700 uppercase tracking-wide"
                >
                  {th}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {entries.map((entry, index) => (
              <tr
                key={entry.id}
                className={`transition-colors duration-200 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                } hover:bg-gray-100`}
              >
                <td className="px-4 py-2 capitalize font-medium">{entry.type}</td>
                <td className="px-4 py-2 font-semibold">${entry.amount.toFixed(2)}</td>
                <td className="px-4 py-2 capitalize">{entry.category}</td>
                <td className="px-4 py-2">{entry.description || '-'}</td>
                <td className="px-4 py-2">{format(entry.createdAt.toDate(), 'dd/MM/yyyy')}</td>
                <td className="px-4 py-2 flex gap-2">
                  <button
                    onClick={() => handleDelete(entry.id)}
                    className="btn bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md transition-transform transform hover:scale-105 shadow-md"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default EntriesTable;
