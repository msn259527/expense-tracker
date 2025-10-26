import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { useAuth } from '../context/AuthProvider';

const AddEntry = () => {
  const { user } = useAuth();
  const [type, setType] = useState('income'); // income or expense
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || !category) return;

    try {
      await addDoc(collection(db, 'entries'), {
        uid: user.uid,
        type,
        amount: parseFloat(amount),
        category,
        description,
        createdAt: Timestamp.now(),
      });

      setAmount('');
      setCategory('');
      setDescription('');
      setType('income');
    } catch (err) {
      console.error('Error adding entry:', err);
    }
  };

  return (
    <div className="card max-w-md mx-auto mt-6 p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
      <h2
        className="text-2xl font-semibold mb-6"
        style={{ fontFamily: 'Inter, sans-serif' }}
      >
        Add Entry
      </h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <select
          value={type}
          onChange={e => setType(e.target.value)}
          className="input bg-gray-50 focus:ring-2 focus:ring-cyan-400 transition-all"
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          className="input focus:ring-2 focus:ring-cyan-400 transition-all"
          required
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="input focus:ring-2 focus:ring-cyan-400 transition-all"
          required
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="input focus:ring-2 focus:ring-cyan-400 transition-all"
        />

        <button
          type="submit"
          className={`btn px-4 py-2 rounded-md font-semibold transition-transform duration-200 transform hover:scale-105 ${
            type === 'income'
              ? 'btn-income bg-gradient-to-r from-teal-400 to-teal-600 hover:from-teal-500 hover:to-teal-700'
              : 'btn-expense bg-gradient-to-r from-red-400 to-red-600 hover:from-red-500 hover:to-red-700'
          } text-white shadow-md hover:shadow-lg`}
        >
          {type === 'income' ? 'Add Income' : 'Add Expense'}
        </button>
      </form>
    </div>
  );
};

export default AddEntry;
