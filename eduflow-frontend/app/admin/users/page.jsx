"use client";
import React from "react";
import AdminSidebar from "@/app/component/Admin/sidebar/AdminSidebar";
import DashboardHero from "@/app/component/Admin/sidebar/DashboardHero";
import AllUsers from "@/app/component/Admin/Users/AllUsers";
import Heading from "@/app/utils/Heading";

const Page = () => {
  return (
    <div>
      <Heading
        title="LMS - All Users"
        description="Manage all registered users on the LMS platform."
        keywords="LMS, Admin, Users, Dashboard, e-learning"
      />
      <div className="flex min-h-screen">
        <div className="w-1/5 1500px:w-[16%]">
          <AdminSidebar />
        </div>
        <div className="w-[85%]">
          <DashboardHero />
          <AllUsers isTeam={false} />
        </div>
      </div>
    </div>
  );
};

export default Page;
