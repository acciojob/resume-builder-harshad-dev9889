
import React from "react";
import { useDispatch, useSelector } from "react-redux";

const Profile = ({ onNext }) => {
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.profile);

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_PROFILE",
      payload: {
        [e.target.name]: e.target.value
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="form-container">
      <h1>Profile Details</h1>
      <p>Enter your personal information</p>

      <form onSubmit={handleSubmit}>
        <label>First Name</label>
        <input
          type="text"
          name="fname"
          value={profile.fname}
          onChange={handleChange}
          placeholder="Enter first name"
          required
        />

        <label>Last Name</label>
        <input
          type="text"
          name="lname"
          value={profile.lname}
          onChange={handleChange}
          placeholder="Enter last name"
          required
        />

        <label>Phone</label>
        <input
          type="tel"
          name="phone"
          value={profile.phone}
          onChange={handleChange}
          placeholder="Enter phone number"
          required
        />

        <label>Address</label>
        <input
          type="text"
          name="address"
          value={profile.address}
          onChange={handleChange}
          placeholder="Enter address"
          required
        />

        <label>Profile Image URL</label>
        <input
          type="url"
          name="url"
          value={profile.url}
          onChange={handleChange}
          placeholder="Enter image URL"
        />

       <button type="submit" id="next">
  Next
</button>

<button type="submit" id="save_continue">
  Save & Continue
</button>
      </form>
    </div>
  );
};

export default Profile;
