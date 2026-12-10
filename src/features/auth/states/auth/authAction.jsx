import { createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosInstance } from "../../../../config/AxiosInstance"

export let loginEmployee = createAsyncThunk(
  "auth/login",
  async (credentials, thunkApi) => {
    try {
      let res = await AxiosInstance.post('/auth/login', credentials);
      console.log(res.data);
      return res.data;
      
    } catch (error) {
      return thunkApi.rejectWithValue(error)
    }
  },
);
