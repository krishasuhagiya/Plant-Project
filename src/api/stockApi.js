// import axios from "axios";

// const BASE_URL = "http://localhost:5000/api/stock";

// export const getAllStock = () => axios.get(BASE_URL);

// export const addStock = (data) => axios.post(BASE_URL, data);

// export const updateStock = (id, data) =>
//   axios.put(`${BASE_URL}/${id}`, data);

// export const deleteStock = (id) =>
//   axios.delete(`${BASE_URL}/${id}`);
import axios from "axios";

const URL = "http://localhost:5000/api/stock";

export const getAllStock = () => axios.get(URL);
export const addStock = (data) => axios.post(URL, data);
export const updateStock = (id, data) =>
  axios.put(`${URL}/${id}`, data);
export const deleteStock = (id) =>
  axios.delete(`${URL}/${id}`);
