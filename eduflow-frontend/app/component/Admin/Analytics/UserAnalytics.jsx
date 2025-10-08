"use client";
import React from "react";
import {
  ResponsiveContainer,
  XAxis,
  YAxis,
  AreaChart,
  Area,
  Tooltip,
} from "recharts";
import Loader from "../../Loder";
import { useGetUserAnalyticsQuery } from "@/redux/features/analytics/analyticsApi";
import { styles } from "@/app/styles/styles";

const UserAnalytics = ({ isDashboard }) => {
  const { data, isLoading } = useGetUserAnalyticsQuery();

  const analyticsData =
    data?.users?.last12Months?.map((item) => ({
      name: item.month,
      count: item.count,
    })) || [];

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div
          className={`${
            isDashboard
              ? "mt-[50px] dark:bg-[#111c43] shadow-sm pb-5 rounded-sm"
              : "mt-[50px]"
          }`}
        >
          <div className={isDashboard ? "!ml-8 mb-5" : ""}>
            <h1
              className={`${styles.title} ${
                isDashboard ? "!text-[20px]" : ""
              } px-5 !text-start`}
            >
              User Analytics
            </h1>
            {!isDashboard && (
              <p className={`${styles.label} px-5`}>
                Last 12 months analytics data
              </p>
            )}
          </div>

          <div
            className={`w-full flex items-center mt-20 justify-center ${
              isDashboard ? "h-[40vh]" : "h-[60vh]"
            }`}
          >
            <ResponsiveContainer width="90%" height="100%">
              <AreaChart
                data={analyticsData}
                margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
              >
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="count"
                  stroke="#4d62d9"
                  fill="#4d62d9"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </>
  );
};

export default UserAnalytics;
