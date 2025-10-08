"use client";
import React from "react";
import AllCourses from "@/app/component/Admin/Course/AllCourses";
import AdminSidebar from "@/app/component/Admin/sidebar/AdminSidebar";
import DashboardHero from "@/app/component/Admin/sidebar/DashboardHero";
import Heading from "@/app/utils/Heading";

const Page = () => {
  return (
    <div>
      <Heading
        title="LMS - Admin"
        description="LMS is a platform for students to learn and get help from teachers."
        keywords="online learning, programming, LMS, education, admin panel"
      />
      <div className="flex h-screen">
        <div className="w-1/5 1500px:w-[16%]">
          <AdminSidebar />
        </div>
        <div className="w-[85%]">
          <DashboardHero />
          <AllCourses />
        </div>
      </div>
    </div>
  );
};

export default Page;
