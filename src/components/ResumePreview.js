
import React from "react";
import { useSelector } from "react-redux";

const ResumePreview = ({ onBack }) => {
  const profile = useSelector((state) => state.profile);
  const education = useSelector((state) => state.education);
  const skills = useSelector((state) => state.skills);
  const projects = useSelector((state) => state.projects);
  const social = useSelector((state) => state.social);

  return (
    <div className="form-container">
      <h1>My Resume</h1>

      <div className="resume-header">
        {profile.url && (
          <img
            src={profile.url}
            alt="Profile"
            width="120"
            height="120"
            style={{ borderRadius: "50%", objectFit: "cover" }}
          />
        )}

        <h2>{profile.fname} {profile.lname}</h2>
        <p>{profile.phone}</p>
        <p>{profile.address}</p>
      </div>

      <hr />

      <h2>Education</h2>
      {education.map((item, index) => (
        <div key={index}>
          <h3>{item.courseName}</h3>
          <p>{item.college}</p>
          <p>{item.completionYear}</p>
          <p>{item.percentage}%</p>
        </div>
      ))}

      <hr />

      <h2>Skills</h2>
      <ul>
        {skills.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <hr />

      <h2>Projects</h2>
      {projects.map((item, index) => (
        <div key={index}>
          <h3>{item.projectName}</h3>
          <p>{item.techStack}</p>
          <p>{item.description}</p>
        </div>
      ))}

      <hr />

      <h2>Social Media</h2>
      <ul>
        {social.map((item, index) => (
          <li key={index}>
            <a href={item} target="_blank" rel="noreferrer">
              {item}
            </a>
          </li>
        ))}
      </ul>

      <button id="back" onClick={onBack}>
        Back
      </button>

      <button onClick={() => window.print()}>
        Print Resume
      </button>
    </div>
  );
};

export default ResumePreview;
