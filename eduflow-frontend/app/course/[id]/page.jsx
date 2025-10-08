"use client";
import React from "react";
import CourseDetailsPage from "@/app/component/Course/CourseDetailsPage";
import { useParams } from "next/navigation";
import Loader from "@/app/component/Loder";

const Page = () => {
  const params = useParams();

  if (!params?.id) {
    return <Loader />;
  }

  return <CourseDetailsPage id={params.id} />;
};

export default Page;
