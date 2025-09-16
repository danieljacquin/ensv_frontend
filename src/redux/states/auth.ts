import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Auth } from "../../interfaces";
import {
  clearLocalStorage,
  persistLocalStorage,
} from "../../utils/localStorage.util";

const authInitialState: Auth = {
  token: "",
};

const keyValue = "token";

export const authSlice = createSlice({
  name: "auth",
  initialState: localStorage.getItem("token")
    ? JSON.parse(localStorage.getItem("token") as string)
    : authInitialState,
  reducers: {
    setToken: (state, action: PayloadAction<Auth>) => {
      state.token = action.payload;
      persistLocalStorage<Auth>(keyValue, state);
    },
    clearToken: () => {
      clearLocalStorage(keyValue);
      return authInitialState;
    },
  },
});

export const { setToken, clearToken } = authSlice.actions;
export default authSlice.reducer;
