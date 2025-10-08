"use client";
import React, { useEffect, useState } from "react";
import { BiBorderLeft } from "react-icons/bi";
import { PiUsersFourLight } from "react-icons/pi";
import { Box, CircularProgress } from "@mui/material";
import AllInvoices from "../Order/AllInvoices";
import {
  useGetOrdersAnalyticsQuery,
  useGetUserAnalyticsQuery,
} from "@/redux/features/analytics/analyticsApi";
import UserAnalytics from "../Analytics/UserAnalytics";
import OrdersAnalytics from "../Analytics/OrderAnalytics";

const CircularProgressWithLabel = ({ open, value }) => (
  <Box sx={{ position: "relative", display: "inline-flex" }}>
    <CircularProgress
      variant="determinate"
      value={value > 99 ? 100 : value || 0}
      size={45}
      color={value > 99 ? "info" : "error"}
      thickness={4}
      style={{ zIndex: open ? -1 : 1 }}
    />
  </Box>
);

const DashboardWidgets = ({ open }) => {
  const [orderStats, setOrderStats] = useState(null);
  const [userStats, setUserStats] = useState(null);

  const { data: userData, isLoading: userLoading } = useGetUserAnalyticsQuery();
  const { data: orderData, isLoading: orderLoading } =
    useGetOrdersAnalyticsQuery();

  useEffect(() => {
    if (!userLoading && !orderLoading && userData && orderData) {
      const getPercentageChange = (current, previous) =>
        ((current - previous) / (previous || 1)) * 100;

      const users = userData.users.last12Months.slice(-2);
      const orders = orderData.orders.last12Months.slice(-2);

      if (users.length === 2 && orders.length === 2) {
        setUserStats({
          current: users[1].count,
          change: getPercentageChange(users[1].count, users[0].count),
        });
        setOrderStats({
          current: orders[1].count,
          change: getPercentageChange(orders[1].count, orders[0].count),
        });
      }
    }
  }, [userLoading, orderLoading, userData, orderData]);

  return (
    <div className="mt-[50px] min-h-screen">
      <div className="grid grid-cols-[75%,25%]">
        <div className="p-8">
          <UserAnalytics isDashboard />
        </div>

        <div className="pt-[80px] pr-8">
          {[
            { icon: BiBorderLeft, label: "Sales Obtained", stats: orderStats },
            { icon: PiUsersFourLight, label: "New Users", stats: userStats },
          ].map(({ icon: Icon, label, stats }, i) => (
            <div
              key={i}
              className="w-full dark:bg-[#111c43] rounded-sm shadow my-8"
            >
              <div className="flex items-center p-5 justify-between">
                <div>
                  <Icon className="dark:text-[#45cba0] text-black text-[30px]" />
                  <h5 className="pt-2 font-Poppins dark:text-[#fff] text-black text-[20px]">
                    {stats?.current || 0}
                  </h5>
                  <h5 className="pt-2 font-Poppins dark:text-[#45cba0] text-black text-[20px] font-[400]">
                    {label}
                  </h5>
                </div>
                <div>
                  <CircularProgressWithLabel
                    value={stats?.change > 0 ? 100 : 0}
                    open={open}
                  />
                  <h5 className="text-center pt-4">
                    {stats?.change ? `${stats.change.toFixed(2)}%` : "0%"}
                  </h5>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-[65%,35%] mt-[-20px]">
        <div className="dark:bg-[#111c43] w-[94%] mt-[30px] h-[40vh] shadow-sm m-auto">
          <OrdersAnalytics isDashboard />
        </div>
        <div className="p-5">
          <h5 className="dark:text-[#fff] text-black text-[20px] font-[400] font-Poppins pb-3">
            Recent Transactions
          </h5>
          <AllInvoices isDashboard />
        </div>
      </div>
    </div>
  );
};

export default DashboardWidgets;
