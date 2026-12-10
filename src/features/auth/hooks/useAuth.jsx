import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { loginEmployee } from "../states/auth/authAction"
import { useDispatch } from "react-redux";

export let useAuth = () => {
  let navigate = useNavigate()
  let dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm();

  const onRegisterSubmit = (data) => {
    dispatch(loginEmployee(data));
  }

  const onLoginSubmit = (data) => {
    console.log(data);
  }

  return {
    register,
    handleSubmit,
    errors,
    onRegisterSubmit,
    onLoginSubmit,
    navigate
  }
}
