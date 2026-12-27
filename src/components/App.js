```jsx
import React, { useState } from "react";
import "./../styles/App.css";

import Profile from "./Profile";
import Education from "./Education";
import Skills from "./Skills";
import Projects from "./Projects";
import SocialMedia from "./SocialMedia";
import ResumePreview from "./ResumePreview";

const App = () => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(0, prev - 1));
  };

  const steps = [
    "Profile Section",
    "Education Section",
    "Skills Section",
    "Mini Project",
    "Social"
  ];

  return (
    <div className="app">
      {currentStep < 5 && (
        <>
          <header className="app-header">
            <h1>RESUME GENERATOR</h1>
          </header>

          <div className="progress-container">
            {steps.map((step, index) => (
              <div className="progress-step" key={step}>
                <span className={currentStep === index ? "active" : ""}>
                  {index + 1}
                </span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </>
      )}

      {currentStep === 0 && <Profile onNext={handleNext} />}

      {currentStep === 1 && (
        <Education onNext={handleNext} onBack={handleBack} />
      )}

      {currentStep === 2 && (
        <Skills onNext={handleNext} onBack={handleBack} />
      )}

      {currentStep === 3 && (
        <Projects onNext={handleNext} onBack={handleBack} />
      )}

      {currentStep === 4 && (
        <SocialMedia onNext={handleNext} onBack={handleBack} />
      )}

      {currentStep === 5 && (
        <ResumePreview onBack={handleBack} />
      )}
    </div>
  );
};

export default App;
```
