"use client";

import {
  useEditLayoutMutation,
  useGetHeroDataQuery,
} from "@/redux/features/layout/layoutApi";
import React, { useEffect, useState } from "react";
import Loader from "../../Loder";
import { styles } from "@/app/styles/styles";
import { AiOutlineDelete } from "react-icons/ai";
import toast from "react-hot-toast";
import { IoMdAddCircleOutline } from "react-icons/io";

const EditCategories = () => {
  const { data, isLoading, refetch } = useGetHeroDataQuery("Categories", {
    refetchOnMountOrArgChange: true,
  });

  const [editLayout, { isSuccess: layoutSuccess, error }] = useEditLayoutMutation();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (data) {
      setCategories(data.layout.categories);
    }
    if (layoutSuccess) {
      refetch();
      toast.success("Categories updated successfully");
    }
    if (error?.data) {
      toast.error(error.data.message);
    }
  }, [data, layoutSuccess, error]);

  const handleCategoriesAdd = (id, value) => {
    setCategories((prevCategory) =>
      prevCategory.map((i) => (i._id === id ? { ...i, title: value } : i))
    );
  };

  const newCategoriesHandler = () => {
    if (categories.length > 0 && categories[categories.length - 1].title === "") {
      toast.error("Category title cannot be empty");
    } else {
      setCategories((prevCategory) => [...prevCategory, { title: "" }]);
    }
  };

  const areCategoriesUnchanged = (originalCategories, newCategories) => {
    return JSON.stringify(originalCategories) === JSON.stringify(newCategories);
  };

  const isAnyCategoryTitleEmpty = (categories) => {
    return categories.some((q) => q.title === "");
  };

  const handleEdit = async () => {
    if (
      !areCategoriesUnchanged(data.layout.categories, categories) &&
      !isAnyCategoryTitleEmpty(categories)
    ) {
      await editLayout({
        type: "Categories",
        categories,
      });
    }
  };

  return isLoading ? (
    <Loader />
  ) : (
    <div className="mt-10 text-center dark:bg-dark-500 dark:text-white">
      <h1 className={styles.title}>All Categories</h1>
      {categories.map((item, index) => (
        <div className="p-3" key={index}>
          <div className="flex items-center w-full justify-center">
            <input
              type="text"
              className={`${styles.input} !w-[unset] !border-none !text-[20px]`}
              value={item.title}
              onChange={(e) => handleCategoriesAdd(item._id, e.target.value)}
              placeholder="Enter category title"
            />
            <AiOutlineDelete
              className="dark:text-white text-black text-[18px] cursor-pointer"
              onClick={() =>
                setCategories((prevCategory) =>
                  prevCategory.filter((i) => i._id !== item._id)
                )
              }
            />
          </div>
        </div>
      ))}
      <br />
      <br />
      <div className="w-full flex justify-center">
        <IoMdAddCircleOutline
          className="dark:text-white text-black text-[25px] cursor-pointer"
          onClick={newCategoriesHandler}
        />
      </div>
      <div
        className={`${styles.button} !w-[100px] !min-h-[40px] dark:text-white text-black bg-[#cccccc34] 
          ${
            areCategoriesUnchanged(data?.layout.categories, categories) ||
            isAnyCategoryTitleEmpty(categories)
              ? "!cursor-not-allowed"
              : "!cursor-pointer !bg-[#42d383]"
          } !rounded absolute bottom-12 right-12`}
        onClick={
          areCategoriesUnchanged(data?.layout.categories, categories) ||
          isAnyCategoryTitleEmpty(categories)
            ? () => null
            : handleEdit
        }
      >
        Save
      </div>
    </div>
  );
};

export default EditCategories;