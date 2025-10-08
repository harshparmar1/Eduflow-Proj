import { styles } from "@/app/styles/styles";
import { useUpdatePasswordMutation } from "@/redux/features/user/userApi";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const ChangePassword = () => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [updatePassword, { isSuccess, error }] = useUpdatePasswordMutation();

  const passwordChangeHandler = async (e) => {
    e.preventDefault();
    if (confirmPassword !== newPassword) {
      toast.error("Passwords do not match");
      return;
    }
    await updatePassword({ oldPassword, newPassword });
  };

  useEffect(() => {
    if (isSuccess) toast.success("Password changed successfully");
    if (error?.data?.message) toast.error(error.data.message);
  }, [isSuccess, error]);

  return (
    <div className="w-full pl-7 px-2 800px:px-5 800px:pl-0">
      <h1 className="text-center text-[25px] 800px:text-[30px] font-Poppins font-[500] text-black dark:text-[#fff] pb-2">
        Change Password
      </h1>
      <div className="w-full">
        <form
          onSubmit={passwordChangeHandler}
          className="flex flex-col items-center"
        >
          {[
            {
              label: "Enter your old password",
              state: oldPassword,
              setState: setOldPassword,
            },
            {
              label: "Enter your new password",
              state: newPassword,
              setState: setNewPassword,
            },
            {
              label: "Confirm your new password",
              state: confirmPassword,
              setState: setConfirmPassword,
            },
          ].map(({ label, state, setState }) => (
            <div key={label} className="w-[100%] 800px:w-[60%] mt-2">
              <label className="block pb-2 text-black dark:text-[#fff]">
                {label}
              </label>
              <input
                type="password"
                className={`${styles.input} !w-[95%] mb-4 800px:mb-0 text-black dark:text-[#fff]`}
                required
                value={state}
                onChange={(e) => setState(e.target.value)}
              />
            </div>
          ))}
          <input
            type="submit"
            className="w-[95%] h-[40px] border border-[#37a39a] text-center text-black dark:text-[#fff] rounded-[3px] mt-8 cursor-pointer"
            value="Update"
          />
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
