import React, { useState } from 'react';

const StepOne = ({ data, setData, onNext }) => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-red-600">Step 1: Personal Info</h2>
      
      <div className="space-y-4">
        <input
          type="text"
          placeholder="First Name"
          value={data.firstName || ''}
          onChange={(e) => setData({...data, firstName: e.target.value})}
          className="w-full p-3 border border-red-300 rounded focus:outline-none focus:border-red-500"
        />
        
        <input
          type="text"
          placeholder="Last Name"
          value={data.lastName || ''}
          onChange={(e) => setData({...data, lastName: e.target.value})}
          className="w-full p-3 border border-red-300 rounded focus:outline-none focus:border-red-500"
        />
        
        <input
          type="email"
          placeholder="Email"
          value={data.email || ''}
          onChange={(e) => setData({...data, email: e.target.value})}
          className="w-full p-3 border border-red-300 rounded focus:outline-none focus:border-red-500"
        />
      </div>
      
      <button
        onClick={onNext}
        className="mt-6 px-6 py-2 bg-red-500 text-white rounded hover:bg-red-600"
      >
        Next
      </button>
    </div>
  );
};

export default StepOne;