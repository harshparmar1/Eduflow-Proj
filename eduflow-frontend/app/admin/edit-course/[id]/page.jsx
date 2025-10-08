"use client";
import React from "react";
import EditCourse from "@/app/component/Admin/Course/EditCourse";
import AdminSidebar from "@/app/component/Admin/sidebar/AdminSidebar";
import DashboardHero from "@/app/component/Admin/sidebar/DashboardHero";
import Heading from "@/app/utils/Heading";
import PropTypes from "prop-types";

const Page = ({ params }) => {
  const resolvedParams = React.use(params);
  const id = resolvedParams?.id;

  return (
    <div>
      <Heading
        title="LMS - Edit Course"
        description="LMS is a platform for students to learn and for admins to manage courses."
        keywords="LMS, admin panel, edit course, education, e-learning"
      />
      <div className="flex min-h-screen">
        <div className="w-1/5 1500px:w-[16%]">
          <AdminSidebar />
        </div>
        <div className="w-[85%]">
          <DashboardHero />
          <EditCourse id={id} />
        </div>
      </div>
    </div>
  );
};

Page.propTypes = {
  params: PropTypes.shape({
    id: PropTypes.string.isRequired,
  }).isRequired,
};

export default Page;
