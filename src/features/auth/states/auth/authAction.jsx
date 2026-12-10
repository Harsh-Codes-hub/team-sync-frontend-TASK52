import { createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosInstance } from "../../../../config/AxiosInstance"

export let loginEmployee = createAsyncThunk(
  "auth/login",
  async (credentials, thunkApi) => {
    try {
      let res = await AxiosInstance.post('auth/login', credentials);
      return res.data.data;
      
    } catch (error) {
      return thunkApi.rejectWithValue(error)
    }
  },
);

export let currentLoggedEmployee = createAsyncThunk(
  "auth/me",
  async (_, thunkApi) => {
        try {
      let res = await AxiosInstance.get('auth/me');
      return res.data.user;
      
    } catch (error) {
      return thunkApi.rejectWithValue(error)
    }
  }
)