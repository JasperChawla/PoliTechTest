import React from 'react';

function TopNav() {
  return (
    <div className="w-full bg-gray-100 p-4 flex justify-between items-center shadow">
      <h1 className="text-xl font-bold text-red-600">Politech</h1>
      <div className="flex gap-4">
        <button className="text-gray-700">Select Term</button>
        <button className="text-gray-700">Change State</button>
        <div className="flex gap-2">
          <button className="text-gray-700">🔧</button>
          <button className="text-gray-700">🔄</button>
          <button className="text-gray-700">⟳</button>
        </div>
      </div>
    </div>
  );
}

export default TopNav;
