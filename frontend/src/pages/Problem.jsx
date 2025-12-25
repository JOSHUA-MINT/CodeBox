import React, { useState } from 'react';

const Problem = () => {
  const [verdict, setVerdict] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRun = () => {
    setLoading(true);
    // Mocking execution logic
    setTimeout(() => {
      setVerdict({
        status: 'Accepted',
        output: 'Hello World',
        expected: 'Hello World',
        runtime: '42ms'
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="flex h-screen bg-[#0a0a0a]">
      {/* Left: Problem Details */}
      <div className="w-1/2 p-6 overflow-y-auto border-r border-gray-800">
        <h1 className="text-3xl font-bold mb-4">Two Sum</h1>
        <span className="px-3 py-1 rounded bg-green-900 text-green-400 text-sm mb-4 inline-block">Easy</span>
        
        <div className="space-y-4 text-gray-300">
          <p>Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to target.</p>
          <h3 className="text-xl font-semibold text-white">Input Format</h3>
          <p className="bg-[#1e1e1e] p-2 rounded">int[] nums, int target</p>
          <h3 className="text-xl font-semibold text-white">Output Format</h3>
          <p className="bg-[#1e1e1e] p-2 rounded">int[] indices</p>
          <h3 className="text-xl font-semibold text-white">Sample Test Case</h3>
          <pre className="bg-[#1e1e1e] p-4 rounded text-sm">Input: nums = [2,7,11,15], target = 9{"\n"}Output: [0,1]</pre>
        </div>
      </div>

      {/* Right: Code & Terminal */}
      <div className="w-1/2 flex flex-col">
        <div className="flex-grow bg-[#1e1e1e] p-4 font-mono text-sm">
          {/* Code Editor Placeholder */}
          <textarea className="w-full h-full bg-transparent outline-none text-green-400" placeholder="// Write your code here..." />
        </div>
        
        {/* Terminal Footer */}
        <div className="h-64 bg-[#0a0a0a] border-t border-gray-800 p-4">
          <div className="flex justify-between mb-4">
            <h3 className="text-gray-500 font-bold uppercase tracking-widest text-xs">Terminal Output</h3>
            <button onClick={handleRun} disabled={loading} className="bg-green-600 hover:bg-green-700 px-4 py-1 rounded text-sm font-bold">
              {loading ? 'Running...' : 'Run Code'}
            </button>
          </div>
          
          {verdict && (
            <div className="font-mono text-sm space-y-2">
              <p className={`text-xl font-bold ${verdict.status === 'Accepted' ? 'text-green-500' : 'text-red-500'}`}>{verdict.status}</p>
              <p><span className="text-gray-500">Output:</span> {verdict.output}</p>
              <p><span className="text-gray-500">Expected:</span> {verdict.expected}</p>
              <p className="text-gray-500 text-xs mt-2">Runtime: {verdict.runtime}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Problem;