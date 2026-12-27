
import { createStore } from "redux";

const initialState = {
  profile: {
    fname: "",
    lname: "",
    phone: "",
    address: "",
    url: ""
  },
  education: [],
  skills: [],
  projects: [],
  social: []
};

const resumeReducer = (state = initialState, action) => {
  switch (action.type) {
    case "UPDATE_PROFILE":
      return {
        ...state,
        profile: {
          ...state.profile,
          ...action.payload
        }
      };

    case "SET_EDUCATION":
      return {
        ...state,
        education: action.payload
      };

    case "SET_SKILLS":
      return {
        ...state,
        skills: action.payload
      };

    case "SET_PROJECTS":
      return {
        ...state,
        projects: action.payload
      };

    case "SET_SOCIAL":
      return {
        ...state,
        social: action.payload
      };

    default:
      return state;
  }
};

const store = createStore(resumeReducer);

export default store;
