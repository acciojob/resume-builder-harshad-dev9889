
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const SocialMedia = ({ onNext, onBack }) => {
  const dispatch = useDispatch();
  const social = useSelector((state) => state.social);

  const [link, setLink] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleAdd = (e) => {
    e.preventDefault();

    if (!link.trim()) return;

    const updatedSocial = [...social];

    if (editIndex !== null) {
      updatedSocial[editIndex] = link;
      setEditIndex(null);
    } else {
      updatedSocial.push(link);
    }

    dispatch({
      type: "SET_SOCIAL",
      payload: updatedSocial
    });

    setLink("");
  };

  const handleEdit = (index) => {
    setLink(social[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    dispatch({
      type: "SET_SOCIAL",
      payload: social.filter((_, i) => i !== index)
    });

    setLink("");
    setEditIndex(null);
  };

  return (
    <div className="form-container">
      <h1>Social Media</h1>

      <form onSubmit={handleAdd}>
        <label>Social Media Link</label>
        <input
          name="Social"
          type="url"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder="Enter profile URL"
          required
        />

        <button type="submit" id="add_social">
          {editIndex !== null ? "Update Link" : "Add Social"}
        </button>
      </form>

      {social.map((item, index) => (
        <div key={index}>
          <p>{item}</p>

          <button type="button" onClick={() => handleEdit(index)}>
            Edit
          </button>

          <button
            type="button"
             id="delete_social"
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

export default SocialMedia;
