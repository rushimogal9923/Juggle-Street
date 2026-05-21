// import api from "../api/axios";
import api, { localApi } from "../api/axios";
import { setToken } from "../utils/token";

export const loginUser = async (email: string, password: string) => {
  const response = await localApi.post("/api/auth/login", { email, password });
  console.log("LOGIN RESPONSE:", response.data);
  console.log("FULL RESPONSE:", JSON.stringify(response.data));
  console.log("TOKEN:", response.data.accessToken);
  localStorage.setItem("userName", response.data.name || email);

  const token = response.data.accessToken;
  if (!token) {
    return;
  }

  setToken(token);
  return response.data;
};

export const registerUser = async (
  name: string,
  email: string,
  phone: string,
  password: string,
) => {
  const response = await localApi.post("/api/auth/signup", {
    Name: name,
    Email: email,
    Password: password,
    Mobile: phone,
    Village: "",
    Taluka: "",
    District: "",
    State: "",
  });

  console.log("REGISTER RESPONSE:", response.data);
  return response.data;
};

export const updateUser = async (
  id: number,
  name: string,
  email: string,
  mobile: string,
  village: string,
  taluka: string,
  district: string,
  state: string,
) => {
  const response = await localApi.put(`/api/dashboard/updateuser/${id}`, {
    id,
    name,
    email,
    mobile,
    village,
    taluka,
    district,
    state,
  });

  console.log("UPDATE RESPONSE:", response.data);
  return response.data;
};

export const deleteUser = async (id: number) => {
  const response = await localApi.delete(`/api/dashboard/deleteuser/${id}`);

  console.log("DELETE RESPONSE:", response.data);
  return response.data;
};
