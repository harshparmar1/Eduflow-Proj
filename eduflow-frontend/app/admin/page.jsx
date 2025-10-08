"use client";
import React from "react";
import Heading from "../utils/Heading";
import AdminSidebar from "../component/Admin/sidebar/AdminSidebar";
import AdminProtected from "../hooks/adminProtected";
import DashboardHero from "../component/Admin/sidebar/DashboardHero";

const Page = () => {
  return (
    <AdminProtected>
      <Heading
        title="EduFlow - Admin Dashboard"
        description="Manage the EduFlow platform efficiently with the admin panel."
        keywords="EduFlow, Admin, Dashboard, E-learning, MERN"
      />
      <div className="flex min-h-screen">
        <div className="w-1/5 1500px:w-[16%]">
          <AdminSidebar />
        </div>
        <div className="w-[85%]">
          <DashboardHero isDashboard />
        </div>
      </div>
    </AdminProtected>
  );
};

export default Page;
