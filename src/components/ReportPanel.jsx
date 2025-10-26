import React, { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { useAuth } from '../context/AuthProvider';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import ExportControls from './ExportControls';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const ReportPanel = () => {
  const { user } = useAuth();
  const [data, setData] = useState({ labels: [], datasets: [] });

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, 'entries'), where('uid', '==', user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const entries = snapshot.docs.map((doc) => doc.data());

      const categories = [...new Set(entries.map((e) => e.category))];

      const incomeData = categories.map((cat) =>
        entries
          .filter((e) => e.category === cat && e.type === 'income')
          .reduce((a, b) => a + b.amount, 0)
      );

      const expenseData = categories.map((cat) =>
        entries
          .filter((e) => e.category === cat && e.type === 'expense')
          .reduce((a, b) => a + b.amount, 0)
      );

      setData({
        labels: categories,
        datasets: [
          {
            label: 'Income',
            data: incomeData,
            backgroundColor: 'rgba(14, 165, 164, 0.8)',
            borderRadius: 6,
            maxBarThickness: 50,
            hoverBackgroundColor: 'rgba(14, 165, 164, 1)',
            hoverBorderWidth: 2,
            hoverBorderColor: '#0ea5a4',
          },
          {
            label: 'Expense',
            data: expenseData,
            backgroundColor: 'rgba(220, 38, 38, 0.8)',
            borderRadius: 6,
            maxBarThickness: 50,
            hoverBackgroundColor: 'rgba(220, 38, 38, 1)',
            hoverBorderWidth: 2,
            hoverBorderColor: '#dc2626',
          },
        ],
      });
    });

    return () => unsubscribe();
  }, [user]);

  return (
    <div
      className="mt-6 max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
      id="report-section"
    >
      <h2 className="text-2xl font-semibold mb-6" style={{ fontFamily: 'Inter, sans-serif' }}>
        Monthly Report
      </h2>

      {data.labels.length === 0 ? (
        <p className="text-gray-500">No entries yet.</p>
      ) : (
        <div className="mb-6">
          <Bar
            data={data}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'top',
                  labels: { font: { size: 14, family: 'Inter, sans-serif' } },
                },
                tooltip: {
                  enabled: true,
                  mode: 'index',
                  intersect: false,
                  backgroundColor: '#111',
                  titleFont: { family: 'Inter, sans-serif', size: 14 },
                  bodyFont: { family: 'Inter, sans-serif', size: 12 },
                  padding: 10,
                  cornerRadius: 6,
                },
                title: {
                  display: true,
                  text: 'Income vs Expense by Category',
                  font: { size: 16, family: 'Inter, sans-serif', weight: '600' },
                },
              },
              interaction: { mode: 'nearest', axis: 'x', intersect: false },
              animation: { duration: 1200, easing: 'easeOutQuart' },
              scales: {
                y: {
                  beginAtZero: true,
                  ticks: { stepSize: 50 },
                  grid: { color: 'rgba(0,0,0,0.05)' },
                },
                x: { grid: { display: false } },
              },
            }}
          />
        </div>
      )}

      <ExportControls />
    </div>
  );
};

export default ReportPanel;
