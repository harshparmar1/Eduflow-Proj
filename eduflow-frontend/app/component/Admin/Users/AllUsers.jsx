"use client";
import React, { useState, useEffect, useMemo } from "react";
import { AiOutlineDelete, AiOutlineMail } from "react-icons/ai";
import { Box, Button, Modal } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useTheme } from "next-themes";
import Loader from "../../Loder";
import { format } from "timeago.js";
import {
  useDeleteUserMutation,
  useGetAllUsersQuery,
  useUpdateUserRoleMutation,
} from "@/redux/features/user/userApi";
import { styles } from "@/app/styles/styles";
import toast from "react-hot-toast";

const AllUsers = ({ isTeam }) => {
  const { theme } = useTheme();
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState("");

  const { isLoading, data, refetch } = useGetAllUsersQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });

  const [deleteUser, { isSuccess: successDelete, error: errorDelete }] =
    useDeleteUserMutation();
  const [updateUserRole, { error: updateError, isSuccess }] =
    useUpdateUserRoleMutation();

  useEffect(() => {
    if (updateError)
      toast.error(updateError?.data?.message || "Error updating user role");
    if (isSuccess) {
      refetch();
      toast.success("User role updated successfully");
      setActive(false);
    }
    if (successDelete) {
      refetch();
      toast.success("User deleted successfully");
      setOpen(false);
    }
    if (errorDelete)
      toast.error(errorDelete?.data?.message || "Error deleting user");
  }, [updateError, isSuccess, successDelete, errorDelete, refetch]);

  const rows = useMemo(
    () =>
      data?.users
        ?.filter((user) => (isTeam ? user.role === "admin" : true))
        ?.map((user) => ({
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          courses: user.courses.length,
          created_at: format(user.createdAt),
        })) || [],
    [data, isTeam]
  );

  const columns = [
    { field: "id", headerName: "ID", flex: 0.3 },
    { field: "name", headerName: "Name", flex: 0.5 },
    { field: "email", headerName: "Email", flex: 0.5 },
    { field: "role", headerName: "Role", flex: 0.5 },
    { field: "courses", headerName: "Purchased Courses", flex: 0.5 },
    { field: "created_at", headerName: "Joined At", flex: 0.5 },
    {
      field: "  ",
      headerName: "Delete",
      flex: 0.2,
      renderCell: (params) => {
        return (
          <>
            <Button
              onClick={() => {
                setOpen(!open);
                setUserId(params.row.id);
              }}
            >
              <AiOutlineDelete
                className="dark:text-white text-black"
                size={20}
              />
            </Button>
          </>
        );
      },
    },
  ];

  const handleDeleteUser = async () => {
    await deleteUser(userId);
  };

  const handleSubmit = async () => {
    await updateUserRole({ email: "new@user.com", role: "admin" }); // Example static values
  };

  return (
    <div className="mt-[120px]">
      {isLoading ? (
        <Loader />
      ) : (
        <Box m="20px">
          <div className="w-full flex justify-end"></div>
          <Box m="40px 0 0 0" height="80vh" sx={getGridStyles(theme)}>
            <DataGrid checkboxSelection rows={rows} columns={columns} />
          </Box>

          {/* Add Member Modal */}
          <Modal open={active} onClose={() => setActive(false)}>
            <Box sx={modalBoxStyle}>
              <h1 className={styles.title}>Add New Member</h1>
              <div className="mt-4">
                <input
                  type="email"
                  placeholder="Enter email"
                  className={styles.input}
                />
                <select className={styles.input}>
                  <option value="admin">Admin</option>
                  <option value="user">User</option>
                </select>
                <div
                  className={`${styles.button} my-6 !h-[30px]`}
                  onClick={handleSubmit}
                >
                  Submit
                </div>
              </div>
            </Box>
          </Modal>
          {open && (
            <Modal open={open} onClose={() => setOpen(false)}>
              <Box className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[450px] bg-white dark:bg-slate-900 rounded-[8px] shadow p-4 outline-none">
                <h1 className={`${styles.title}`}>
                  Are you sure you want to delete this user?
                </h1>
                <div className="flex justify-between mt-4 ml-1">
                  <button
                    className={`${styles.button} w-[120px] h-[30px] bg-[#d63f3f]`}
                    onClick={handleDeleteUser}
                  >
                    Delete
                  </button>
                  <button
                    className={`${styles.button} w-[120px]  ml-14 h-[30px] bg-[#57c7a3]`}
                    onClick={() => setOpen(false)}
                  >
                    Cancel
                  </button>
                </div>
              </Box>
            </Modal>
          )}
        </Box>
      )}
    </div>
  );
};

// Function to get DataGrid styles
const getGridStyles = (theme) => ({
  "& .MuiDataGrid-root": { border: "none", outline: "none" },
  "& .MuiDataGrid-row": {
    color: theme === "dark" ? "#fff" : "#000",
    borderBottom: theme === "dark" ? "1px solid #ffffff30" : "1px solid #ccc",
  },
  "& .MuiDataGrid-columnHeaders, & .MuiDataGrid-footerContainer": {
    backgroundColor: theme === "dark" ? "#3e4396" : "#a4a9fc",
  },
  "& .MuiDataGrid-virtualScroller": {
    backgroundColor: theme === "dark" ? "#1f2a40" : "#f2f0f0",
  },
  "& .MuiCheckbox-root": {
    color: theme === "dark" ? "#b7ebde" : "#000",
  },
});

// Custom Modal Box Style
const modalBoxStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 450,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: "8px",
};

export default AllUsers;
