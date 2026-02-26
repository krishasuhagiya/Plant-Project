import axios from "axios";

const URL = "http://localhost:5000/api/categories";

export const getCategories = () => axios.get(URL);
export const addCategory = (data) => axios.post(URL, data);
export const updateCategory = (id, data) =>
  axios.put(`${URL}/${id}`, data);
export const deleteCategory = (id) =>
  axios.delete(`${URL}/${id}`);
