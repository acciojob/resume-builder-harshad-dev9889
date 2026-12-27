
import React, { useState } from "react";
import "./../styles/App.css";
import Profile from "./Profile";
import Education from "./Education";
import Skills from "./Skills";
import Projects from "./Projects";

const App = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1);
  };

  return (
    <div className="app">
      {currentStep === 0 && (
        <Profile onNext={handleNext} />
      )}

      {currentStep === 1 && (
        <Education
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {currentStep === 2 && (
        <Skills
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {currentStep === 3 && (
        <Projects
          onNext={handleNext}
          onBack={handleBack}
        />
      )}

      {currentStep === 4 && (
        <div className="form-container">
          <h1>Social Media</h1>
          <p>Social Media section will be added next.</p>
          <button id="back" onClick={handleBack}>
            Back
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
