
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const Education = ({ onNext, onBack }) => {
  const dispatch = useDispatch();
  const education = useSelector((state) => state.education);

  const [form, setForm] = useState({
    courseName: "",
    completionYear: "",
    college: "",
    percentage: ""
  });

  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleAdd = (e) => {
    e.preventDefault();

    let updatedEducation = [...education];

    if (editIndex !== null) {
      updatedEducation[editIndex] = form;
      setEditIndex(null);
    } else {
      updatedEducation.push(form);
    }

    dispatch({
      type: "SET_EDUCATION",
      payload: updatedEducation
    });

    setForm({
      courseName: "",
      completionYear: "",
      college: "",
      percentage: ""
    });
  };

  const handleEdit = (index) => {
    setForm({ ...education[index] });
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    dispatch({
      type: "SET_EDUCATION",
      payload: education.filter((_, i) => i !== index)
    });

    if (editIndex === index) {
      setEditIndex(null);
      setForm({
        courseName: "",
        completionYear: "",
        college: "",
        percentage: ""
      });
    }
  };

  return (
    <div className="form-container">
      <h1>Education Details</h1>

      <form onSubmit={handleAdd}>
        <label>Course Name</label>
        <input
          name="courseName"
          value={form.courseName}
          onChange={handleChange}
          required
        />

        <label>Completion Year</label>
        <input
          name="completionYear"
          value={form.completionYear}
          onChange={handleChange}
          required
        />

        <label>College</label>
        <input
          name="college"
          value={form.college}
          onChange={handleChange}
          required
        />

        <label>Percentage</label>
        <input
          name="percentage"
          value={form.percentage}
          onChange={handleChange}
          required
        />

        <button type="submit" id="add_education">
          {editIndex !== null ? "Update Education" : "Add Education"}
        </button>
      </form>

      {education.map((item, index) => (
        <div key={index}>
          <h3>{item.courseName}</h3>
          <p>{item.college} - {item.completionYear}</p>
          <p>{item.percentage}%</p>

          <button type="button" onClick={() => handleEdit(index)}>
            Edit
          </button>

          <button
            type="button"
            id="delete"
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

export default Education;
