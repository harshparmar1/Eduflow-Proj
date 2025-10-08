"use client";
import React, { useEffect, useState } from "react";
import SideBarProfile from "./SideBarProfile";
import { useLogoutQuery } from "@/redux/features/auth/authApi";
import { signOut } from "next-auth/react";
import ProfileInfo from "./ProfileInfo";
import ChangePassword from "./ChangePassword";
import { useGetUsersAllCoursesQuery } from "@/redux/features/courses/courseApi";
import CourseCard from "../Course/CourseCard";
import PropTypes from "prop-types";
import Loader from "../Loder";

const Profile = ({ user }) => {
  const [scroll, setScroll] = useState(false);
  const [avatar, setAvatar] = useState(null);
  const [logout, setLogout] = useState(false);
  const [courses, setCourses] = useState([]);
  const [active, setActive] = useState(1);
  const [isLoad, setisLoad] = useState(false);

  const { data } = useGetUsersAllCoursesQuery(undefined, {});
  const { refetch: logoutRefetch } = useLogoutQuery(undefined, {
    skip: !logout,
  });

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 85);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (data && user?.courses) {
      const filteredCourses = user.courses
        .map((userCourse) =>
          data.courses.find((course) => course._id === userCourse._id)
        )
        .filter(Boolean);
      setCourses(filteredCourses);
    }
  }, [data, user?.courses]);

  const logoutHandler = async () => {
    setLogout(true);
    await signOut();
    logoutRefetch();
  };

  return (
    <>
      {isLoad ? (
        <Loader />
      ) : (
        <div className="w-[85%] flex mx-auto">
          <div
            className={`w-[260px] 800px:w-[310px] h-[450px] dark:bg-slate-900 bg-white bg-opacity-90 border dark:border-[#ffffff1d] border-[#00000014] rounded-[5px] shadow-sm dark:shadow-sm mt-[80px] mb-[80px] sticky ${
              scroll ? "top-[120px]" : "top-[30px]"
            } left-[30px]`}
          >
            <SideBarProfile
              user={user}
              active={active}
              avatar={avatar}
              setActive={setActive}
              logoutHandler={logoutHandler}
              setisLoad={setisLoad}
            />
          </div>
          <div className="w-full h-full bg-transparent mt-[80px]">
            {active === 1 && <ProfileInfo avatar={avatar} user={user} />}
            {active === 2 && <ChangePassword />}
            {active === 3 && (
              <div className="w-full pl-7 px-2 800px:px-10 800px:pl-8">
                <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 md:gap-[25px] lg:grid-cols-2 lg:gap-[25px] xl:grid-cols-3 xl:gap-[35px]">
                  {courses.length > 0 ? (
                    courses.map((item, index) => (
                      <CourseCard item={item} key={index} isProfile={true} />
                    ))
                  ) : (
                    <h1 className="text-center text-[18px] font-Poppins">
                      You don't have any purchased courses!
                    </h1>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

Profile.propTypes = {
  user: PropTypes.shape({
    courses: PropTypes.arrayOf(
      PropTypes.shape({
        _id: PropTypes.string.isRequired,
      })
    ),
    name: PropTypes.string,
    email: PropTypes.string,
    avatar: PropTypes.shape({
      url: PropTypes.string,
    }),
  }).isRequired,
};

export default Profile;
