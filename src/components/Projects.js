
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const Projects = ({ onNext, onBack }) => {
  const dispatch = useDispatch();
  const projects = useSelector((state) => state.projects);

  const [form, setForm] = useState({
    projectName: "",
    techStack: "",
    description: ""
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

    const updatedProjects = [...projects];

    if (editIndex !== null) {
      updatedProjects[editIndex] = form;
      setEditIndex(null);
    } else {
      updatedProjects.push(form);
    }

    dispatch({
      type: "SET_PROJECTS",
      payload: updatedProjects
    });

    setForm({
      projectName: "",
      techStack: "",
      description: ""
    });
  };

  const handleEdit = (index) => {
    setForm({ ...projects[index] });
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    dispatch({
      type: "SET_PROJECTS",
      payload: projects.filter((_, i) => i !== index)
    });
    setEditIndex(null);
    setForm({
      projectName: "",
      techStack: "",
      description: ""
    });
  };

  return (
    <div className="form-container">
      <h1>Projects</h1>

      <form onSubmit={handleAdd}>
        <label>Project Name</label>
        <input
          name="projectName"
          value={form.projectName}
          onChange={handleChange}
          required
        />

        <label>Tech Stack</label>
        <input
          name="techStack"
          value={form.techStack}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <button type="submit" id="add_project">
          {editIndex !== null ? "Update Project" : "Add Project"}
        </button>
      </form>

      {projects.map((item, index) => (
        <div key={index}>
          <h3>{item.projectName}</h3>
          <p>{item.techStack}</p>
          <p>{item.description}</p>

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

export default Projects;
