import { useGetCourseContentQuery } from "@/redux/features/courses/courseApi";
import React, { useState } from "react";
import Loader from "../Loder";
import Heading from "@/app/utils/Heading";
import CourseContentMedia from "./CourseContentMedia";
import Header from "../Header";
import ContentCourseList from "./ContentCourseList";

const CourseContent = ({ id, user }) => {
  const {
    data: contentData,
    data: courseData,
    isLoading,
    refetch,
  } = useGetCourseContentQuery(id, { refetchOnMountOrArgChange: true });
  console.log("courseData: ", courseData);

  const data = contentData?.content || [];
  const [activeVideo, setActiveVideo] = useState(0);
  const [open, setOpen] = useState(false);
  const [route, setRoute] = useState("Login");

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <Header
            activeItem={1}
            open={open}
            setOpen={setOpen}
            route={route}
            setRoute={setRoute}
          />
          <div className="w-full min-h-screen bg-white dark:bg-gray-900">
            <div className="w-[95%] max-w-[1600px] mx-auto">
              <Heading
                title={data[activeVideo]?.title || "Course Title"}
                description="Course description"
                keywords={data[activeVideo]?.tags || []}
              />
              <h1 className="font-[600] text-black dark:text-sky-400 pt-5 text-[30px] text-start pl-5">
                {courseData?.course?.name}
              </h1>
              <div className="grid grid-cols-2 800px:grid-cols-10 gap-5">
                <div className="800px:col-span-7">
                  <CourseContentMedia
                    data={data}
                    id={id}
                    activeVideo={activeVideo}
                    setActiveVideo={setActiveVideo}
                    user={user}
                    refetch={refetch}
                  />
                </div>
                <div className="800px:col-span-3 sticky top-24 h-screen overflow-y-auto">
                  <ContentCourseList
                    setActiveVideo={setActiveVideo}
                    data={data}
                    activeVideo={activeVideo}
                    isDemo={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default CourseContent;
