import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const stats = { easy: 12, medium: 5, hard: 1 };
  
  return (
    <div className="max-w-6xl mx-auto p-8">
      <header className="flex justify-between items-center mb-12">
        <h1 className="text-4xl font-bold">Dashboard</h1>
        <Link to="/upload" className="bg-blue-600 px-6 py-2 rounded-lg hover:bg-blue-700 transition">Upload Question</Link>
      </header>

      {/* Stats Section */}
      <div className="grid grid-cols-4 gap-6 mb-12">
        <div className="bg-[#1e1e1e] p-6 rounded-xl border border-gray-800">
          <p className="text-gray-500 text-sm">Total Solved</p>
          <p className="text-3xl font-bold">{stats.easy + stats.medium + stats.hard}</p>
        </div>
        <div className="bg-[#1e1e1e] p-6 rounded-xl border-l-4 border-green-500">
          <p className="text-green-500 text-sm">Easy</p>
          <p className="text-3xl font-bold">{stats.easy}</p>
        </div>
        <div className="bg-[#1e1e1e] p-6 rounded-xl border-l-4 border-yellow-500">
          <p className="text-yellow-500 text-sm">Medium</p>
          <p className="text-3xl font-bold">{stats.medium}</p>
        </div>
        <div className="bg-[#1e1e1e] p-6 rounded-xl border-l-4 border-red-500">
          <p className="text-red-500 text-sm">Hard</p>
          <p className="text-3xl font-bold">{stats.hard}</p>
        </div>
      </div>

      {/* Solved Problems Table */}
      <h2 className="text-xl font-bold mb-4">Solved Problems</h2>
      <table className="w-full bg-[#1e1e1e] rounded-xl overflow-hidden mb-12 border border-gray-800">
        <thead className="bg-[#2a2a2a] text-gray-400 text-left text-sm uppercase">
          <tr>
            <th className="p-4">Problem</th>
            <th className="p-4">Difficulty</th>
            <th className="p-4">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-800">
          <tr>
            <td className="p-4 font-medium"><Link to="/problem/1" className="hover:text-blue-400">Two Sum</Link></td>
            <td className="p-4 text-green-500">Easy</td>
            <td className="p-4 text-gray-400 italic">Accepted</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Home;