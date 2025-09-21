import React, { useState } from 'react';

const StepTwo = ({ data, setData, onNext, onBack }) => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-red-600">Step 2: Address</h2>
      
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Street Address"
          value={data.address || ''}
          onChange={(e) => setData({...data, address: e.target.value})}
          className="w-full p-3 border border-red-300 rounded focus:outline-none focus:border-red-500"
        />
        
        <input
          type="text"
          placeholder="City"
          value={data.city || ''}
          onChange={(e) => setData({...data, city: e.target.value})}
          className="w-full p-3 border border-red-300 rounded focus:outline-none focus:border-red-500"
        />
        
        <input
          type="text"
          placeholder="ZIP Code"
          value={data.zip || ''}
          onChange={(e) => setData({...data, zip: e.target.value})}
          className="w-full p-3 border border-red-300 rounded focus:outline-none focus:border-red-500"
        />
      </div>
      
      <div className="mt-6 flex gap-4">
        <button
          onClick={onBack}
          className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="px-6 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default StepTwo;