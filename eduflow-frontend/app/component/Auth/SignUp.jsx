import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  AiOutlineEye,
  AiOutlineEyeInvisible,
  AiFillGithub,
} from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import { IoClose } from "react-icons/io5";
import { styles } from "../../../app/styles/styles";
import { useRegisterMutation } from "@/redux/features/auth/authApi";
import toast from "react-hot-toast";

const schema = Yup.object().shape({
  name: Yup.string().required("Please enter your name!"),
  email: Yup.string()
    .email("Invalid email!")
    .required("Please enter your email"),
  password: Yup.string().required("Please enter your password!").min(6),
});

const SignUp = ({ setRoute,setOpen }) => {
  const [show, setShow] = useState(false);
  const [register, { data, error, isSuccess }] = useRegisterMutation();

  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "Registration successful");
      setRoute("Verification");
    }
    if (error?.data?.message) {
      toast.error(error.data.message);
    }
  }, [isSuccess, error]);

  const formik = useFormik({
    initialValues: { name: "", email: "", password: "" },
    validationSchema: schema,
    onSubmit: async ({ name, email, password }) => {
      await register({ name, email, password });
    },
  });

  const { errors, touched, values, handleChange, handleSubmit } = formik;

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="relative bg-gray-800 text-white p-8 rounded-2xl shadow-lg w-96">
        {/* Close Button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-3 right-3 text-white hover:text-gray-900 transition"
        >
          <IoClose size={24} />
        </button>
        <h1 className={`${styles.title}`}>Join EduFlow</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-400 mb-2" htmlFor="name">
              Enter your Name
            </label>
            <input
              type="text"
              id="name"
              value={values.name}
              onChange={handleChange}
              placeholder="John Doe"
              className={`${
                errors.name && touched.name ? "border-red-500" : ""
              } ${styles.input1}`}
            />
            {errors.name && touched.name && (
              <span className="text-red-500 pt-3 block">{errors.name}</span>
            )}
          </div>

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
              value="Sign Up"
              className="w-full bg-blue-500 hover:bg-blue-600 transition duration-200 text-white py-2 rounded-lg font-semibold cursor-pointer"
            />
          </div>

          {/* <h5 className="text-center pt-4 font-Poppins text-[14px] text-black dark:text-white">
           <b>Or join with</b>
          </h5>
          <div className="flex items-center justify-center my-3">
            <FcGoogle size={30} className="cursor-pointer mr-2" />
            <AiFillGithub size={30} className="cursor-pointer ml-2" />
          </div> */}

          <h5 className="text-center pt-4 font-Poppins text-[14px]">
            Already have an account?
            <span
              className="text-[#2190ff] pl-1 cursor-pointer"
              onClick={() => setRoute("Login")}
            >
              Sign in
            </span>
          </h5>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
