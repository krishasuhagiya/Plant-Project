import axios from "axios";

const URL = "http://localhost:5000/api/settings";

export const getSettings = () => axios.get(URL);
export const updateSettings = (data) => axios.put(URL, data);
