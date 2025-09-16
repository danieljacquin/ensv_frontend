import { apiClient } from "../../../apis/axiosInstance";
import { PaginationOptions } from "../interfaces/paginationOptions";
import { Response, User } from "../interfaces/user";

const sleep = (seconds: number): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, 1000 * seconds);
  });
};

export const getAll = async ({
  page = 1,
  rowsPerPage = 5,
}: PaginationOptions): Promise<Response> => {
  const params = new URLSearchParams();
  if (page) params.append("page", (page + 1).toString());
  if (rowsPerPage) params.append("rowsPerPage", rowsPerPage.toString());

  const { data } = await apiClient.get<Response>("/user", { params });
  return data;
};

export interface UserLike {
  name: string;
  email: string;
  password: string;
}

export const create = async (user: UserLike): Promise<User> => {
  await sleep(2);
  const { data } = await apiClient.post<User>("/user", user);
  return data;
};

export const update = async (user: User): Promise<User> => {
  const { data } = await apiClient.put<User>(`/user/${user.id}`, {
    email: user.email,
    name: user.name,
    password: user.password,
  });
  return data;
};

export const remove = async (id: number): Promise<User> => {
  const { data } = await apiClient.delete(`/user/${id}`);
  return data;
};
