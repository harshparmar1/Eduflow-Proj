"use client";
import React, { useEffect } from "react";
import CourseContent from "@/app/component/Course/CourseContent";
import Loader from "@/app/component/Loder";
import { redirect, useParams } from "next/navigation";
import { useLoadUserQuery } from "@/redux/features/api/apiSlice";

const Page = () => {
  const params = useParams();
  const { data, isLoading } = useLoadUserQuery(undefined, {});
  const user = data?.user;
  const courseId = params?.id;

  useEffect(() => {
    if (data && courseId) {
      // Check if user has purchased this course
      const isPurchased = user?.courses?.some(
        (course) => course._id?.toString() === courseId
      );
      console.log('isPurchased: ', isPurchased)
      if (!isPurchased) {
        redirect("/");
      }
    }
  }, [data, courseId, user?.courses]);

  if (isLoading || !courseId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (!user) {
    redirect("/login");
    return null;
  }

  return <CourseContent id={courseId} user={user} />;
};

export default Page;
