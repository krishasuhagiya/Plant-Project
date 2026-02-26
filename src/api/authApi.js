import axios from "axios";

const URL = "http://localhost:5000/api/admin";

export const registerAdmin = (data) =>
  axios.post(`${URL}/register`, data);

export const loginAdmin = (data) =>
  axios.post(`${URL}/login`, data);

export const getProfile = () =>
  axios.get(`${URL}/profile`, {
    headers: {
      Authorization: localStorage.getItem("token")
    }
  });
