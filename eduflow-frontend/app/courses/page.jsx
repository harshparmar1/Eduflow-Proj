"use client";
import { useGetUsersAllCoursesQuery } from "@/redux/features/courses/courseApi";
import { useGetHeroDataQuery } from "@/redux/features/layout/layoutApi";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import Header from "../component/Header";
import Heading from "../utils/Heading";
import { styles } from "../styles/styles";
import CourseCard from "../component/Course/CourseCard";
import Footer from "../component/Footer";
import Loader from "../component/Loder";

const Page = () => {
  const searchParams = useSearchParams();
  const search = searchParams?.get("title");
  const { data, isLoading } = useGetUsersAllCoursesQuery();
  const { data: categoriesData } = useGetHeroDataQuery("Categories");
  const [route, setRoute] = useState("Login");
  const [open, setOpen] = useState(false);
  const [courses, setCourses] = useState([]);
  console.log('courses: ', courses)
  const [category, setCategory] = useState("All");
  console.log('category: ', category)

  useEffect(() => {
    if (!data?.courses) return;

    let filteredCourses = data.courses;

    if (category !== "All") {
      filteredCourses = filteredCourses.filter(
        (item) => item.category === category
      );
    }

    if (search) {
      filteredCourses = filteredCourses.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    console.log('filteredCourses: ', filteredCourses)
    setCourses(filteredCourses);
  }, [data, category, search]);

  const categories = categoriesData?.layout?.categories || [];

  return (
    <div>
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <Header
            route={route}
            setRoute={setRoute}
            open={open}
            setOpen={setOpen}
            activeItem={1}
            courses={data}
          />
          <div className="w-[96%] 800px:w-[85%] m-auto min-h-[70vh]">
            <Heading
              title="All courses - ELearning"
              description="ELearning is a programming community"
              keywords="Programming community, coding skills, expert insights, collaboration, growth"
            />
            <br />
            <div className="w-full flex items-center flex-wrap">
              <div
                className={`h-[35px] ${
                  category === "All" ? "bg-[crimson]" : "bg-[#5050cb]"
                } 
                m-3 px-3 rounded-[30px] flex items-center justify-center font-Poppins cursor-pointer`}
                onClick={() => setCategory("All")}
              >
                All
              </div>
              {categories.map((item, index) => (
                <div key={index}>
                  <div
                    className={`h-[35px] ${
                      category === item.title ? "bg-[crimson]" : "bg-[#5050cb]"
                    } 
                    m-3 px-3 rounded-[30px] flex items-center justify-center font-Poppins cursor-pointer`}
                    onClick={() => setCategory(item.title)}
                  >
                    {item.title}
                  </div>
                </div>
              ))}
            </div>
            {courses.length === 0 && (
              <p
                className={`${styles.label} justify-center min-h-[50vh] flex items-center`}
              >
                {search
                  ? "No courses found"
                  : "No courses found in this category. Please try another one!"}
              </p>
            )}
            <br />
            <br />
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 1500px:grid-cols-4 mb-12">
              {courses.map((item, index) => (
                <CourseCard item={item} key={index} />
              ))}
            </div>
          </div>
          <Footer />
        </>
      )}
    </div>
  );
};

export default Page;
