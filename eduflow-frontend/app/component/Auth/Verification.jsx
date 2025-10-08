import { styles } from "@/app/styles/styles";
import { useActivationMutation } from "@/redux/features/auth/authApi";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "react-hot-toast";

import { VscWorkspaceTrusted } from "react-icons/vsc";
import { useSelector } from "react-redux";

const Verification = ({ setRoute }) => {
  const { token } = useSelector((state) => state.auth);
  const [activation, { isSuccess, error }] = useActivationMutation();
  const [invalidError, setInvalidError] = useState(false);
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];
  const [verifyNumber, setVerifyNumber] = useState(["", "", "", ""]);

  useEffect(() => {
    if (isSuccess) {
      toast.success("Account activated successfully");
      setRoute("Login");
    }
    if (error?.data?.message) {
      toast.error(error.data.message);
      setInvalidError(true);
    }
  }, [isSuccess, error]);

  const verificationHandler = async ({ setRoute, setOpen }) => {
    const verificationCode = verifyNumber.join("");
    if (verificationCode.length !== 4) {
      setInvalidError(true);
      return;
    }
    await activation({
      activation_token: token,
      activation_code: verificationCode,
    });
  };

  const handleInputChange = (index, value) => {
    if (!/^\d?$/.test(value)) return; // Prevent non-numeric input
    setInvalidError(false);
    const newVerifyNumber = [...verifyNumber];
    newVerifyNumber[index] = value;
    setVerifyNumber(newVerifyNumber);

    if (value === "" && index > 0) {
      inputRefs[index - 1].current?.focus();
    } else if (value && index < 3) {
      inputRefs[index + 1].current?.focus();
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="relative bg-gray-800 text-white p-8 rounded-2xl shadow-lg w-96">
        <h1 className={styles.title}>Verify your Account</h1>
        <br />
        <div className="w-full flex items-center justify-center mt-2">
          <div className="w-[80px] h-[80px] rounded-full bg-[#497DF2] flex items-center justify-center">
            <VscWorkspaceTrusted size={40} />
          </div>
        </div>
        <br />
        <br />
        <div className="1100px:w-[70%] m-auto mr-20 flex items-center justify-around space-x-4">
          {verifyNumber.map((num, index) => (
            <input
              key={`verification-input-${index + 1}`}
              ref={inputRefs[index]}
              type="text"
              inputMode="numeric"
              className={`w-[65px] h-[65px] bg-transparent border-[3px] rounded-[10px] flex items-center text-black dark:text-white justify-center text-[18px] font-Poppins outline-none text-center pl-1  ${
                invalidError
                  ? "shake border-red-500"
                  : "dark:border-white border-[#0000004a]"
              }`}
              maxLength={1}
              value={num}
              onChange={(e) => handleInputChange(index, e.target.value)}
            />
          ))}
        </div>
        <br />
        <br />
        <div className="w-full flex justify-center">
          <button
            className="w-full bg-blue-500 hover:bg-blue-600 transition duration-200 text-white py-2 rounded-lg font-semibold"
            onClick={verificationHandler}
          >
            Verify OTP
          </button>
        </div>
        <br />
        <h5 className="text-center pt-4 font-Poppins text-[14px] text-black dark:text-white">
          Go back to sign in?
          <span
            className="text-[#2190ff] pl-1 cursor-pointer"
            onClick={() => setRoute("Login")}
          >
            Sign in
          </span>
        </h5>
      </div>
    </div>
  );
};

export default Verification;
