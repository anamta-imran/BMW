import axios from "axios";

const userAPI = axios.create({
  baseURL: "http://localhost:8000/api/auth",
});

export default userAPI;