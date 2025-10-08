"use client";
import React from "react";
import CreateCourse from "@/app/component/Admin/Course/CreateCourse";
import AdminSidebar from "@/app/component/Admin/sidebar/AdminSidebar";
import DashboardHero from "@/app/component/Admin/sidebar/DashboardHero";
import Heading from "@/app/utils/Heading";

const Page = () => {
  return (
    <div>
      <Heading
        title="LMS - Create Course"
        description="LMS is a platform for students to learn and for admins to create courses."
        keywords="LMS, admin panel, create course, education, e-learning"
      />
      <div className="flex">
        <div className="w-1/5 1500px:w-[16%]">
          <AdminSidebar />
        </div>
        <div className="w-[85%]">
          <DashboardHero />
          <CreateCourse />
        </div>
      </div>
    </div>
  );
};

export default Page;
