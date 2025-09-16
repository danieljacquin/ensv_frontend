import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "./states/auth";
import { Auth } from "../interfaces";

export interface AppStore {
    auth: Auth;
}

export default configureStore<AppStore>({
    reducer: {
        auth: authSlice.reducer
    }
})