"use client";
import React from "react";
import EditFaq from "@/app/component/Admin/Customization/EditFaq";
import AdminSidebar from "@/app/component/Admin/sidebar/AdminSidebar";
import DashboardHero from "@/app/component/Admin/sidebar/DashboardHero";
import Heading from "@/app/utils/Heading";

const Page = () => {
  return (
    <div>
      <Heading
        title="LMS - Edit FAQ"
        description="Manage frequently asked questions on your LMS platform."
        keywords="LMS, FAQ, admin panel, education, e-learning"
      />
      <div className="flex min-h-screen">
        <div className="w-1/5 1500px:w-[16%]">
          <AdminSidebar />
        </div>
        <div className="w-[85%]">
          <DashboardHero />
          <EditFaq />
        </div>
      </div>
    </div>
  );
};

export default Page;
