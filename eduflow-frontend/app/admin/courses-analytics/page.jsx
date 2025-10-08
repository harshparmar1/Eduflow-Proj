"use client";
import React from "react";
import CourseAnalytics from "@/app/component/Admin/Analytics/CourseAnalytics";
import AdminSidebar from "@/app/component/Admin/sidebar/AdminSidebar";
import DashboardHero from "@/app/component/Admin/sidebar/DashboardHero";
import Heading from "@/app/utils/Heading";

const Page = () => {
  return (
    <div>
      <Heading
        title="LMS - Admin Analytics"
        description="LMS is a platform for students to learn and get insights on their learning progress."
        keywords="LMS, admin panel, analytics, course analytics, education"
      />
      <div className="flex h-screen">
        <div className="w-1/5 1500px:w-[16%]">
          <AdminSidebar />
        </div>
        <div className="w-[85%]">
          <DashboardHero />
          <CourseAnalytics />
        </div>
      </div>
    </div>
  );
};

export default Page;
