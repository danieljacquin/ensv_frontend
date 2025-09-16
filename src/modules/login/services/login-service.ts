import { apiClient } from "../../../apis/axiosInstance";
import { Auth } from "../../../interfaces";

interface Login {
  email: string;
  password: string;
}

export const login = async (login: Login): Promise<Auth> => {
  const { data } = await apiClient.post<Auth>(`/auth/login`, login, {
    headers: {
      skipAuth: true, // Esto evita que se agregue el Authorization
    },
  });
  return data;
};
