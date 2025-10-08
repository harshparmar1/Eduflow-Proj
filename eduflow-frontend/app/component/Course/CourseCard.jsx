import Ratings from "@/app/utils/Ratings";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { AiOutlineUnorderedList } from "react-icons/ai";

const CourseCard = ({ item = {}, isProfile }) => {
  return (
    <Link
      href={`${
        !isProfile ? `/course/${item?._id}` : `/course-access/${item?._id}`
      }`}
      prefetch={true}
    >
      <div className="w-full min-h-[35vh] dark:bg-slate-500 dark:bg-opacity-20 backdrop-blur border dark:border-[#ffffff1d] border-[#0000015] dark:shadow-[bg-slate-700] rounded-lg p-3 shadow-sm dark:shadow-inner">
        {item?.thumbnail?.url && (
          <Image
            src={item.thumbnail.url}
            width={500}
            height={300}
            objectFit="contain"
            className="rounded w-full"
            alt={item.name || "Course Thumbnail"}
          />
        )}
        <br />
        <h1 className="font-Poppins text-[16px] text-black dark:text-[#fff]">
          {item?.name || "Untitled Course"}
        </h1>
        <div className="w-full flex items-center justify-between pt-2">
          <Ratings rating={item?.ratings || 0} />
          <h5
            className={`text-black dark:text-[#fff] ${
              isProfile && "hidden 800px:inline"
            }`}
          >
            {item?.purchased || 0} Student{item?.purchased !== 1 ? "s" : ""}
          </h5>
        </div>
        <div className="w-full flex items-center justify-between pt-3">
          <div className="flex">
            <h3 className="text-black dark:text-[#fff]">
              {item?.price === 0 ? "Free" : `₹${item?.price}`}
            </h3>
            {item?.estimatedPrice && (
              <h5 className="pl-3 text-[14px] mt-[-5px] line-through opacity-80 text-black dark:text-[#fff]">
                ₹{item.estimatedPrice}
              </h5>
            )}
          </div>
          <div className="flex items-center pb-3">
            <AiOutlineUnorderedList size={20} fill="#fff" />
            <h5 className="pl-2 text-black dark:text-[#fff]">
              {item?.courseData?.length || 0} Lecture
              {item?.courseData?.length !== 1 ? "s" : ""}
            </h5>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CourseCard;
