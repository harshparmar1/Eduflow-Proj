"use client";
import React, { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box } from "@mui/material";
import { useTheme } from "next-themes";
import { useGetAllCoursesQuery } from "@/redux/features/courses/courseApi";
import { format } from "timeago.js";
import { useGetAllUsersQuery } from "@/redux/features/user/userApi";
import { AiOutlineMail } from "react-icons/ai";
import Loader from "../../Loder";
import { useGetAllOrdersQuery } from "@/redux/features/orders/orderApi";

const AllInvoices = ({ isDashboard = false }) => {
  const { theme } = useTheme();
  const { isLoading, data: ordersData } = useGetAllOrdersQuery({});
  const { data: usersData } = useGetAllUsersQuery({});
  const { data: coursesData } = useGetAllCoursesQuery({});
  const [orderData, setOrderData] = useState([]);
  console.log("orderData: ", orderData);

  useEffect(() => {
    if (ordersData && usersData && coursesData) {
      const formattedOrders = ordersData.orders.map((order) => {
        const user = usersData.users.find((user) => user._id === order.userId);
        const course = coursesData.courses.find(
          (course) => course._id === order.courseId
        );
        return {
          id: order._id,
          userName: user?.name || "Unknown",
          userEmail: user?.email || "N/A",
          title: course?.name || "Unknown Course",
          price: `₹${course?.price || 0}`,
          created_at: format(order.createdAt),
        };
      });
      setOrderData(formattedOrders);
    }
  }, [ordersData, usersData, coursesData]);

  const columns = [
    { field: "id", headerName: "Name", flex: isDashboard ? 0.6 : 0.5 },
    ...(isDashboard
      ? []
      : [
          { field: "userEmail", headerName: "Email", flex: 1 },
          { field: "title", headerName: "Course Title", flex: 1 },
        ]),
    { field: "price", headerName: "Price", flex: 0.5 },
    { field: "created_at", headerName: "Created At", flex: 0.5 },
  ];

  return (
    <div className={isDashboard ? "mt-0" : "mt-[120px]"}>
      {isLoading ? (
        <Loader />
      ) : (
        <Box m={isDashboard ? "0" : "40px"}>
          <Box
            m={isDashboard ? "0" : "40px 0 0 0"}
            height={isDashboard ? "35vh" : "90vh"}
            overflow="hidden"
            sx={{
              "& .MuiDataGrid-root": { border: "none", outline: "none" },
              "& .MuiDataGrid-sortIcon, & .css-pqjvzy-MuiSvgIcon-root-MuiSelect-icon":
                {
                  color: theme === "dark" ? "#fff" : "#000",
                },
              "& .MuiDataGrid-row": {
                color: theme === "dark" ? "#fff" : "#000",
                borderBottom:
                  theme === "dark" ? "1px solid #ffffff30" : "1px solid #ccc",
              },
              "& .MuiDataGrid-columnHeaders": {
                borderBottom: "none",
                backgroundColor: theme === "dark" ? "#3e4396" : "#a4a9fc",
              },
              "& .MuiDataGrid-virtualScroller": {
                backgroundColor: theme === "dark" ? "#1f2a40" : "#f2f0f0",
              },
              "& .MuiDataGrid-footerContainer": {
                color: theme === "dark" ? "#fff" : "#000",
                borderTop: "none",
                backgroundColor: theme === "dark" ? "#3e4396" : "#a4a9fc",
              },
              "& .MuiCheckbox-root": {
                color:
                  theme === "dark" ? "#b7ebde !important" : "#000 !important",
              },
            }}
          >
            <DataGrid
              checkboxSelection={!isDashboard}
              rows={orderData}
              columns={columns}
            />
          </Box>
        </Box>
      )}
    </div>
  );
};

export default AllInvoices;
