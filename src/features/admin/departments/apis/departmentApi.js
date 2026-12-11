import { AxiosInstance } from "../../../../config/AxiosInstance";

export const createDepartmentApi = async (data) => {
  try {
    let res = await AxiosInstance.post("/departments/create", data);
    console.log(res);
    return res;
  } catch (error) {
    console.log("error in department creation", error);
  }
};

export const getAllDepartmentsApi = async () => {
  try {
    let res = await AxiosInstance.get("/departments");
    console.log(res);
    return res.data;
  } catch (error) {
    console.log("error in department creation", error);
  }
};