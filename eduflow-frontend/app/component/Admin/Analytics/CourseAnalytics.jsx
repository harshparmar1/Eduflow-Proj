"use client";
import React from "react";
import {
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  Label,
  YAxis,
  LabelList,
} from "recharts";
import Loader from "../../Loder";
import { useGetCoursesAnalyticsQuery } from "@/redux/features/analytics/analyticsApi";
import { styles } from "@/app/styles/styles"; // Ensure this import is correct

const CourseAnalytics = () => {
  const { data, isLoading } = useGetCoursesAnalyticsQuery();

  const analyticsData =
    data?.courses?.last12Months?.map((item) => ({
      name: item.month,
      uv: item.count,
    })) || [];

  const minValue = 0;

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="h-full  text-white p-6 rounded-lg">
          {" "}
          {/* Ensure these classes are correct */}
          <div className="mt-5">
            <h1 className={`${styles.title} px-5 text-start`}>
              Courses Analytics
            </h1>
            <p className={`${styles.label} px-5`}>
              Last 12 months analytics data
            </p>
          </div>
          <div className="w-full h-[400px] mt-24 flex items-center justify-center  rounded-lg shadow-md p-4">
            <ResponsiveContainer width="90%" height="100%">
              <BarChart width={150} height={300} data={analyticsData}>
                <XAxis dataKey="name">
                  <Label offset={0} position="insideBottom" />
                </XAxis>
                <YAxis domain={[minValue, "auto"]} />
                <Bar dataKey="uv" fill="#3faf82">
                  <LabelList dataKey="uv" position="top" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </>
  );
};

export default CourseAnalytics;
