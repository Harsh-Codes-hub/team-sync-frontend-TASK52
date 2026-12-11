import { AxiosInstance } from "../../../config/AxiosInstance";

export const logoutApi = async () => {
  try {
    let res = await AxiosInstance.post("/auth/logout");
    return res;
  } catch (error) {
    console.error("Error in logout api", error);
  }
}