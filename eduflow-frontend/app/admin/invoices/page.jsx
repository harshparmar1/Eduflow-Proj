"use client";
import React from "react";
import AllInvoices from "@/app/component/Admin/Order/AllInvoices";
import AdminSidebar from "@/app/component/Admin/sidebar/AdminSidebar";
import DashboardHero from "@/app/component/Admin/sidebar/DashboardHero";
import Heading from "@/app/utils/Heading";

const Page = () => {
  return (
    <div>
      <Heading
        title="LMS - All Invoices"
        description="Manage all invoices related to course purchases in the LMS admin panel."
        keywords="LMS, Admin Panel, Invoices, Orders, e-learning"
      />
      <div className="flex min-h-screen">
        <div className="w-1/5 1500px:w-[16%]">
          <AdminSidebar />
        </div>
        <div className="w-[85%]">
          <DashboardHero />
          <AllInvoices />
        </div>
      </div>
    </div>
  );
};

export default Page;
