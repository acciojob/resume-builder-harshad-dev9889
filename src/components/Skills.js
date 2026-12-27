
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const Skills = ({ onNext, onBack }) => {
  const dispatch = useDispatch();
  const skills = useSelector((state) => state.skills);

  const [skill, setSkill] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleAddSkill = (e) => {
    e.preventDefault();

    if (!skill.trim()) return;

    let updatedSkills = [...skills];

    if (editIndex !== null) {
      updatedSkills[editIndex] = skill;
      setEditIndex(null);
    } else {
      updatedSkills.push(skill);
    }

    dispatch({
      type: "SET_SKILLS",
      payload: updatedSkills
    });

    setSkill("");
  };

  const handleEdit = (index) => {
    setSkill(skills[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    dispatch({
      type: "SET_SKILLS",
      payload: skills.filter((_, i) => i !== index)
    });
    setEditIndex(null);
    setSkill("");
  };

  return (
    <div className="form-container">
      <h1>Skills</h1>

      <form onSubmit={handleAddSkill}>
        <label>Enter Skill</label>
        <input
          name="skill"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          placeholder="Enter your skill"
          required
        />

        <button type="submit" id="add_skill">
          {editIndex !== null ? "Update Skill" : "Add Skill"}
        </button>
      </form>

      {skills.map((item, index) => (
        <div key={index}>
          <p>{item}</p>

          <button type="button" onClick={() => handleEdit(index)}>
            Edit
          </button>

          <button
            type="button"
            id="delete_skill"
            onClick={() => handleDelete(index)}
          >
            Delete
          </button>
        </div>
      ))}

      <button id="back" onClick={onBack}>
        Back
      </button>

     <button id="next" onClick={onNext}>
  Next
</button>

<button id="save_continue" onClick={onNext}>
  Save & Continue
</button>
    </div>
  );
};

export default Skills;
