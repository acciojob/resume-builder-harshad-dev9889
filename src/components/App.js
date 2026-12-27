
import React, { useState } from "react";
import "./../styles/App.css";
import Profile from "./Profile";

const App = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    setCurrentStep(currentStep + 1);
  };

  return (
    <div className="app">
      {currentStep === 0 ? (
        <Profile onNext={handleNext} />
      ) : (
        <div className="form-container">
          <h1>Education</h1>
          <p>Next section will be added in the next step.</p>
          <button
            id="back"
            onClick={() => setCurrentStep(currentStep - 1)}
          >
            Back
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
