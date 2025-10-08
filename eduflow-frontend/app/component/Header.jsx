"use client";
import Link from "next/link";
import React, { useEffect, useState, useRef } from "react";
import NavItems from "../utils/NavItems";
import { ThemeSwitcher } from "../utils/ThemeSwitcher";
import { HiOutlineMenuAlt3, HiOutlineUserCircle } from "react-icons/hi";
import CustomModal from "../utils/CustomModal";
import Login from "./Auth/Login";
import SignUp from "./Auth/SignUp";
import Verification from "./Auth/Verification";
import { useSelector } from "react-redux";
import Image from "next/image";
import avatar from "../../public/assets/avatar.jpg";
import { useSession } from "next-auth/react";
import {
  useLogoutQuery,
  useSocialAuthMutation,
} from "@/redux/features/auth/authApi";
import toast from "react-hot-toast";
import { useLoadUserQuery } from "@/redux/features/api/apiSlice";
import { BiSearch } from "react-icons/bi";

const Header = ({
  activeItem,
  setOpen,
  route,
  open,
  setRoute,
  SetisLoad,
  courses,
}) => {
  const [active, setActive] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const { data: userData, isLoading } = useLoadUserQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const { data } = useSession();
  const [socialAuth, { isSuccess }] = useSocialAuthMutation();
  const [logout, setLogout] = useState(false);
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  console.log("searchResults: ", searchResults);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef(null);

  useLogoutQuery(undefined, { skip: !logout });

  useEffect(() => {
    if (!isLoading) {
      if (!userData && data) {
        socialAuth({
          email: data?.user?.email,
          name: data?.user?.name,
          avatar: data?.user?.image,
        });
      }

      if (data === null) {
        if (isSuccess) toast.success("Login successfully");
        if (!userData) setLogout(true);
      }
    }
  }, [data, userData, isLoading, isSuccess]);

  useEffect(() => {
    const handleScroll = () => setActive(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClose = (e) => {
    if (e.target.id === "screen") setOpenSidebar(false);
  };

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearch(query);

    if (query.length > 0) {
      const filteredCourses = courses.courses.filter((course) =>
        course.name.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(filteredCourses);
      setShowSearchResults(true);
    } else {
      setSearchResults([]);
      setShowSearchResults(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      setShowSearchResults(false);
    }
  };

  const handleCourseClick = (courseId) => {
    setShowSearchResults(false);
    setSearch("");
    // Navigate to course details page
    window.location.href = `/course/${courseId}`;
  };

  const authComponent = {
    Login: Login,
    "Sign-Up": SignUp,
    Verification: Verification,
  };

  return (
    <div className="w-full relative">
      {/* Header */}
      <div
        className={`${
          active
            ? "bg-white dark:bg-opacity-50 dark:bg-gradient-to-b dark:from-gray-900 dark:to-black fixed top-0 left-0 w-full h-[80px] z-[80] border-b dark:border-[#ffffff1c] shadow-xl transition duration-500"
            : "w-full border-b dark:border-[#ffffff1c] h-[80px] z-[80] dark:shadow"
        }`}
      >
        <div className="w-[94%] 800px:w-[92%] m-auto py-2 h-full">
          <div className="flex items-center justify-between p-3 h-[79px]">
            {/* Logo */}
            <Link
              href="/"
              prefetch
              className="text-[24px] font-Poppins font-[500] text-black dark:text-white"
            >
              EduFlow
            </Link>

            {/* Navigation & Theme Switch */}
            <div className="flex items-center">
              <NavItems activeItem={activeItem} isMobile={false} />
              <ThemeSwitcher />
              <div className="relative w-64 mx-4" ref={searchRef}>
                <div className="flex items-center">
                  <div className="relative w-full">
                    <input
                      type="text"
                      placeholder="Search Courses..."
                      className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 border text-black border-gray-200 rounded-full focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 placeholder:text-gray-400 transition-all duration-200"
                      value={search}
                      onChange={handleSearch}
                      onKeyPress={handleKeyPress}
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg
                        className="h-5 w-5 text-gray-400"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
                {showSearchResults && (
                  <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                    {searchResults.length > 0 ? (
                      <div className="max-h-[300px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                        {searchResults.map((course) => (
                          <div
                            key={course.id}
                            className="p-3 hover:bg-blue-200 hover:text-white cursor-pointer transition-colors duration-150 border-b border-gray-300 last:border-b-0"
                            onClick={() => handleCourseClick(course._id)}
                          >
                            <Image
                              src={course.thumbnail.url}
                              alt={course.name}
                              width={100}
                              height={100}
                              className="h-28 w-64 object-cover"
                            />
                            <h3 className="font-medium text-sm text-gray-900 truncate">
                              {course.name}
                            </h3>
                            <p className="text-xs text-gray-500 truncate">
                              {course.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-3 text-center text-gray-500">
                        No search results found.
                      </div>
                    )}
                  </div>
                )}
              </div>
              {userData ? (
                <Link href="/profile" prefetch onClick={() => SetisLoad(true)}>
                  <Image
                    src={
                      userData.user.avatar ? userData.user.avatar.url : avatar
                    }
                    width={20}
                    height={100}
                    alt="User Avatar"
                    className="w-12 ml-4 h-11 object-cover rounded-full cursor-pointer border-2 border-transparent hover:border-blue-500 transition duration-300"
                    style={{
                      border: activeItem === 5 ? "2px solid #37a39a" : "none",
                    }}
                  />
                </Link>
              ) : (
                <HiOutlineUserCircle
                  size={20}
                  className="cursor-pointer w-8 h-8 ml-3 dark:text-white text-black"
                  onClick={() => setOpen(true)}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {openSidebar && (
        <div
          id="screen"
          className="fixed w-full h-screen top-0 left-0 z-[99999] bg-[#00000024]"
          onClick={handleClose}
        >
          <div className="w-[69%] fixed right-0 h-screen bg-white dark:bg-slate-900 dark:bg-opacity-90">
            <NavItems activeItem={activeItem} isMobile />
            {userData ? (
              <Link href="/profile" prefetch>
                <Image
                  src={userData.user.avatar ? userData.user.avatar.url : avatar}
                  width={30}
                  height={30}
                  alt="User Avatar"
                  className="ml-5 w-[30px] h-[30px] object-cover rounded-full cursor-pointer"
                  style={{
                    border: activeItem === 5 ? "2px solid #37a39a" : "none",
                  }}
                />
              </Link>
            ) : (
              <HiOutlineUserCircle
                size={24}
                className="hidden 800px:block cursor-pointer dark:text-white text-black"
                onClick={() => setOpen(true)}
              />
            )}
            <p className="text-[15px] px-2 pl-5 text-black dark:text-white mt-5">
              © 2025 ELearning
            </p>
          </div>
        </div>
      )}

      {/* Authentication Modals */}
      {open && route && authComponent[route] && (
        <CustomModal
          open={open}
          setOpen={setOpen}
          setRoute={setRoute}
          activeItem={activeItem}
          component={authComponent[route]}
        />
      )}
    </div>
  );
};

export default Header;
