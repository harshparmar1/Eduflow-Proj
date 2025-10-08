import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  AiOutlineEye,
  AiOutlineEyeInvisible,
  AiFillGithub,
} from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import { styles } from "../../../app/styles/styles";
import { useLoginMutation } from "@/redux/features/auth/authApi";
import { IoClose } from "react-icons/io5";
import toast from "react-hot-toast";
import { signIn } from "next-auth/react";
import { NavLink } from "react-router-dom";

const schema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email!")
    .required("Please enter your email"),
  password: Yup.string().required("Please enter your password!").min(6),
});
 
const Login = ({ setRoute, setOpen }) => {
  const [show, setShow] = useState(false);
  const [login, { isSuccess, error }] = useLoginMutation();

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: schema,
    onSubmit: async ({ email, password }) => {
      await login({ email, password });
    },
  });

  useEffect(() => {
    if (isSuccess) {
      toast.success("Login successful");
      setOpen(false);
      window.location.reload();
    }
    if (error?.data?.message) {
      toast.error(error.data.message);
    }
  }, [isSuccess, error]);

  const { errors, touched, values, handleChange, handleSubmit } = formik;

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="relative bg-gray-800 text-white p-8 rounded-2xl shadow-lg w-96">
        <button
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 text-white hover:text-gray-900 transition"
        >
          <IoClose size={24} />
        </button>
        <h1 className={`${styles.title}`}>Login With EduFlow</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-400 mb-2" htmlFor="email">
              Enter your Email
            </label>
            <input
              type="email"
              id="email"
              value={values.email}
              onChange={handleChange}
              placeholder="loginmail@gmail.com"
              className={`${
                errors.email && touched.email ? "border-red-500" : ""
              } ${styles.input1}`}
            />
            {errors.email && touched.email && (
              <span className="text-red-500 pt-3 block">{errors.email}</span>
            )}
          </div>

          <div className="w-full mt-5 relative mb-1">
            <label className="block text-gray-400 mb-2" htmlFor="password">
              Enter your Password
            </label>
            <input
              type={show ? "text" : "password"}
              id="password"
              value={values.password}
              onChange={handleChange}
              placeholder="••••••••"
              className={`${
                errors.password && touched.password ? "border-red-500" : ""
              } ${styles.input1}`}
            />
            {show ? (
              <AiOutlineEye
                className="absolute bottom-3 right-2 cursor-pointer"
                size={20}
                onClick={() => setShow(false)}
              />
            ) : (
              <AiOutlineEyeInvisible
                className="absolute bottom-3 right-2 cursor-pointer"
                size={20}
                onClick={() => setShow(true)}
              />
            )}
          </div>
          {errors.password && touched.password && (
            <span className="text-red-500 pt-3 block">{errors.password}</span>
          )}

          <div className="w-full mt-5">
            <input
              type="submit"
              value="Login"
              className="w-full bg-blue-500 hover:bg-blue-600 transition duration-200 text-white py-2 rounded-lg font-semibold cursor-pointer"
            />
          </div>
          <br />
          {/* <h5 className="text-center pt-4 font-Poppins text-[14px] text-black dark:text-white">
            <b>Or join with</b>
          </h5>
          <div className="flex items-center justify-center my-3">
            <button
              type="button"
              className="cursor-pointer mr-2"
              onClick={() => signIn("google")}
              tabIndex={0}
            >
              <FcGoogle size={30} />
            </button>
            <button
              type="button"
              className="cursor-pointer ml-2"
              onClick={() => signIn("github")}
              tabIndex={0}
            >
              <AiFillGithub size={30} />
            </button>
          </div> */}
          <h5 className="text-center pt-4 font-Poppins text-[14px]">
            Not have an account?
            <button
              type="button"
              className="text-[#2190ff] pl-1 cursor-pointer"
              onClick={() => setRoute("Sign-Up")}
              onKeyDown={(e) => e.key === "Enter" && setRoute("Sign-Up")}
              tabIndex={0}
            >
              Sign up
            </button>
          </h5>
        </form>
        <br />
      </div>
    </div>
  );
};

export default Login;
