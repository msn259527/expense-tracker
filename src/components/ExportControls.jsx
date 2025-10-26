import React from 'react';
import { useAuth } from '../context/AuthProvider';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import Papa from 'papaparse';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const ExportControls = () => {
  const { user } = useAuth();

  const exportCSV = async () => {
    const q = query(collection(db, 'entries'), where('uid', '==', user.uid));
    const snapshot = await getDocs(q);
    const data = snapshot.docs.map((doc) => doc.data());
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'expense_data.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportPDF = async () => {
    const input = document.getElementById('report-section');
    if (!input) return;
    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'pt', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('expense_report.pdf');
  };

  return (
    <div className="flex flex-wrap gap-4 mt-4 justify-center">
      <button
        onClick={exportCSV}
        className="px-6 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-green-400 to-green-600 shadow-md hover:shadow-xl hover:from-green-500 hover:to-green-700 transform hover:-translate-y-1 transition-all duration-300"
      >
        Export CSV
      </button>
      <button
        onClick={exportPDF}
        className="px-6 py-2 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-400 to-blue-600 shadow-md hover:shadow-xl hover:from-blue-500 hover:to-blue-700 transform hover:-translate-y-1 transition-all duration-300"
      >
        Export PDF
      </button>
    </div>
  );
};

export default ExportControls;
