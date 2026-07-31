import api from "./api";

export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

export const loginUser = async (userData) => {
  const credentials = new URLSearchParams({
    username: userData.email,
    password: userData.password,
  });

  const response = await api.post("/auth/login", credentials, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
  });
  return response.data;
};
