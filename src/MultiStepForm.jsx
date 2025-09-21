import React, { useState } from "react";
import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import StepThree from "./StepThree";

const MultiStepForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [isComplete, setIsComplete] = useState(false);

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);
  
  const handleSubmit = () => {
    console.log('Form Data:', formData);
    setIsComplete(true);
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-red-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-lg text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Success!</h2>
          <p>Your form has been submitted.</p>
          <button
            onClick={() => {
              setStep(1);
              setFormData({});
              setIsComplete(false);
            }}
            className="mt-4 px-6 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Start Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-red-100 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
        {/* Progress Bar */}
        <div className="bg-red-500 h-2 rounded-t-lg">
          <div 
            className="bg-red-700 h-2 rounded-t-lg transition-all"
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>
        
        {/* Step Content */}
        {step === 1 && (
          <StepOne 
            data={formData} 
            setData={setFormData} 
            onNext={nextStep}
          />
        )}
        
        {step === 2 && (
          <StepTwo 
            data={formData} 
            setData={setFormData} 
            onNext={nextStep}
            onBack={prevStep}
          />
        )}
        
        {step === 3 && (
          <StepThree 
            data={formData} 
            onBack={prevStep}
            onSubmit={handleSubmit}
          />
        )}
        
        {/* Step Indicator */}
        <div className="text-center text-gray-500 text-sm pb-4">
          Step {step} of 3
        </div>
      </div>
    </div>
  );
};

export default MultiStepForm;