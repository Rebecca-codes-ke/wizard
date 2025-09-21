import React, { useState } from 'react';

const StepThree = ({ data, onBack, onSubmit }) => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-red-600">Step 3: Review</h2>
      
      <div className="bg-red-50 p-4 rounded mb-6">
        <p><strong>Name:</strong> {data.firstName} {data.lastName}</p>
        <p><strong>Email:</strong> {data.email}</p>
        <p><strong>Address:</strong> {data.address}</p>
        <p><strong>City:</strong> {data.city}</p>
        <p><strong>ZIP:</strong> {data.zip}</p>
      </div>
      
      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
        >
          Back
        </button>
        <button
          onClick={onSubmit}
          className="px-6 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default StepThree;