import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

export const getAllPlants = () => API.get("/api/plants");

export const addPlant = (data) =>
  API.post("/api/plants", data, {
    headers: { "Content-Type": "multipart/form-data" }
  });

export const updatePlant = (id, data) =>
  API.put(`/api/plants/${id}`, data, {
    headers: { "Content-Type": "multipart/form-data" }
  });

export const deletePlant = (id) =>
  API.delete(`/api/plants/${id}`);
