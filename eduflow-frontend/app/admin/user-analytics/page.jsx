"use client";
import React from "react";

import AdminSidebar from "@/app/component/Admin/sidebar/AdminSidebar";
import DashboardHero from "@/app/component/Admin/sidebar/DashboardHero";
import Heading from "@/app/utils/Heading";
import UserAnalytics from "@/app/component/Admin/Analytics/UserAnalytics";

const Page = () => {
  return (
    <div>
      <Heading
        title="LMS - User Analytics"
        description="Track user engagement and performance metrics on the LMS platform."
        keywords="LMS, User Analytics, Dashboard, e-learning, Admin"
      />
      <div className="flex min-h-screen">
        <div className="w-1/5 1500px:w-[16%]">
          <AdminSidebar />
        </div>
        <div className="w-[85%]">
          <DashboardHero />
          <UserAnalytics />
        </div>
      </div>
    </div>
  );
};

export default Page;
