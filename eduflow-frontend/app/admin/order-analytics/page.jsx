"use client";
import React from "react";

import AdminSidebar from "@/app/component/Admin/sidebar/AdminSidebar";
import DashboardHero from "@/app/component/Admin/sidebar/DashboardHero";
import Heading from "@/app/utils/Heading";
import OrdersAnalytics from "@/app/component/Admin/Analytics/OrderAnalytics";

const Page = () => {
  return (
    <div>
      <Heading
        title="LMS - Orders Analytics"
        description="Track and analyze order statistics in the LMS admin panel."
        keywords="LMS, Admin, Orders, Analytics, e-learning"
      />
      <div className="flex min-h-screen">
        <div className="w-1/5 1500px:w-[16%]">
          <AdminSidebar />
        </div>
        <div className="w-[85%]">
          <DashboardHero />
          <OrdersAnalytics />
        </div>
      </div>
    </div>
  );
};

export default Page;
