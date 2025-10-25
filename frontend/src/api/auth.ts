import api from "./axios";

export const registerUser = async (username: string, email: string, password: string) => {
  const res = await api.post("/auth/register", { username, email, password });
  return res.data;
};

export const loginUser = async (email: string, password: string) => {
  const res = await api.post("/auth/login", { email, password });
  localStorage.setItem("token", res.data.access_token);
  return res.data;
};

export const logoutUser = () => {
  localStorage.removeItem("token");
};
