import axios from "axios";


export const notesApi = axios.create({
    baseURL: process.env.REACT_APP_BACKEND_URL,
});