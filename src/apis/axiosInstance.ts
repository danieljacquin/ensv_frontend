import axios, { AxiosRequestConfig } from "axios";
import { getLocalStorage, getMessageFromError } from "../utils";

export const apiClient = axios.create({
  baseURL: process.env.REACT_APP_BACKEND_URL,
});

const updateHeader = (request: AxiosRequestConfig) => {
  // Asegurarse de que headers exista
  request.headers = request.headers || {};

  if (request.headers["skipAuth"]) {
    delete request.headers["skipAuth"];
    return request;
  }

  const { token } = JSON.parse(getLocalStorage("token") as string);

  request.headers = {
    ...request.headers,
    Authorization: "Bearer " + token,
    "Content-Type": "application/json",
  };

  return request;
};

apiClient.interceptors.request.use((request) => {
  updateHeader(request);
  return request;
});

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    return Promise.reject(getMessageFromError(error));
  }
);
