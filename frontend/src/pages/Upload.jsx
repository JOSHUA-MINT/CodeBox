import React from 'react';

const Upload = () => {
  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">Upload New Problem</h1>
      <form className="space-y-6 bg-[#1e1e1e] p-8 rounded-xl border border-gray-800">
        <div>
          <label className="block text-gray-400 mb-2">Title</label>
          <input className="w-full bg-[#0a0a0a] border border-gray-800 p-3 rounded" placeholder="e.g. Reverse String" />
        </div>
        <div>
          <label className="block text-gray-400 mb-2">Difficulty</label>
          <select className="w-full bg-[#0a0a0a] border border-gray-800 p-3 rounded text-white">
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>
        <div>
          <label className="block text-gray-400 mb-2">Description</label>
          <textarea className="w-full bg-[#0a0a0a] border border-gray-800 p-3 rounded h-32" />
        </div>
        <button className="w-full bg-green-600 py-3 rounded font-bold hover:bg-green-700">Publish Problem</button>
      </form>
    </div>
  );
};

export default Upload;