import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/states/auth/authSlice";
import themeReducer from "../shared/states/themeSlice";

export let store = configureStore({
  reducer: {
    auth: authReducer,
    theme: themeReducer,
  },
});