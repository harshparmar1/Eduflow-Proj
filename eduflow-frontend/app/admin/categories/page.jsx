"use client";
import React, { useState } from "react";
import EditCategories from "@/app/component/Admin/Customization/EditCategories";
import AdminSidebar from "@/app/component/Admin/sidebar/AdminSidebar";
import DashboardHero from "@/app/component/Admin/sidebar/DashboardHero";
import Heading from "@/app/utils/Heading";

const Page = () => {
  const [isLoad, setIsLoad] = useState(false);
  return (
    <div>
      <Heading
        title="EduFlow - Admin"
        description="EduFlow is a platform for students to learn and get help from teachers."
        keywords="online learning, programming, EduFlow, education, admin panel"
      />
      <div className="flex h-screen">
        <div className="w-1/5 1500px:w-[16%]">
          <AdminSidebar setIsLoad={setIsLoad} />
        </div>
        <div className="w-[85%]">
          <DashboardHero />
          <EditCategories />
        </div>
      </div>
    </div>
  );
};

export default Page;
