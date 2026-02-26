import axios from "axios";

const URL = "http://localhost:5000/api/offers";

export const getOffers = () => axios.get(URL);
export const addOffer = (data) => axios.post(URL, data);
export const updateOffer = (id, data) =>
  axios.put(`${URL}/${id}`, data);
export const deleteOffer = (id) =>
  axios.delete(`${URL}/${id}`);
