import { useContext } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { Auth } from "../context/AuthContext";
import { toast } from "react-toastify";

export const useAuth = () => {
  const { registeredUsers, setLoggedInUser, setRegisteredUsers } =
    useContext(Auth);

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
  });

  // Login logic
  const loginFormSubmit = (data) => {
    const user = registeredUsers.find((val) => {
      return val.email === data.email && val.password === data.password;
    });

    if (!user) {
      toast.error("Invalid credentials or user not found");
      return;
    }

    setLoggedInUser(user);
    localStorage.setItem("loggedinUser", JSON.stringify(user));

    toast.success("User logged in successfully");

    reset();
    navigate("/main");
  };

  // Register logic
  const registerFormSubmit = (data) => {
    const existingUser = registeredUsers.find(
      (val) => val.email === data.email,
    );

    if (existingUser) {
      toast.error("Email already registered");
      return;
    }

    const arr = [...registeredUsers, data];

    setRegisteredUsers(arr);
    setLoggedInUser(data);

    localStorage.setItem("registeredUsers", JSON.stringify(arr));
    localStorage.setItem("loggedinUser", JSON.stringify(data));

    toast.success("User registered successfully");

    reset();
    navigate("/main");
  };

  return {
    navigate,
    register,
    handleSubmit,
    reset,
    errors,
    isValid,
    loginFormSubmit,
    registerFormSubmit,
  };
};
