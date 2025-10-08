"use client";
import { styles } from "@/app/styles/styles";
import React, { FC, useState } from "react";
import toast from "react-hot-toast";
import {
  AiOutlineDelete,
  AiOutlineDoubleLeft,
  AiOutlinePlayCircle,
  AiOutlinePlusCircle,
} from "react-icons/ai";
import { BiSolidBank, BiSolidPencil } from "react-icons/bi";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";

const CourseContent = ({
  active,
  setActive,
  courseContentData,
  setCourseContentData,
  handleSubmit,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(
    Array(courseContentData.length).fill(false)
  );

  const [activeSection, setActiveSection] = useState(1);

  const handleCollapseToggle = (index) => {
    const updatedCollapsed = [...isCollapsed];
    updatedCollapsed[index] = !updatedCollapsed[index];
    setIsCollapsed(updatedCollapsed);
  };

  const handleRemoveLink = (index, linkIndex) => {
    // Create a deep copy of courseContentData
    const updatedData = [...courseContentData];

    // Create a copy of the links array for the specific index
    const updatedLinks = [...updatedData[index].links];

    // Remove the link at the specified linkIndex
    updatedLinks.splice(linkIndex, 1);

    // Update the links array in the copied data
    updatedData[index] = {
      ...updatedData[index],
      links: updatedLinks,
    };

    // Update the state with the new data
    setCourseContentData(updatedData);
  };

  const handleAddLink = (index) => {
    const updatedData = [...courseContentData];
    if (!updatedData[index].links) {
      updatedData[index].links = [];
    }
    if (Object.isExtensible(updatedData[index]?.links)) {
      updatedData[index]?.links?.push({ title: "", url: "" });
    } else {
      // Clone the links array if it's not extensible
      const newLinks = [...(updatedData[index]?.links || [])];
      newLinks.push({ title: "", url: "" });
      updatedData[index] = {
        ...updatedData[index],
        links: newLinks,
      };
    }
    setCourseContentData(updatedData);
  };

  const newContentHandler = (item) => {
    // First validate the current item
    if (
      !item.videoUrl?.trim() ||
      !item.title?.trim() ||
      !item.description?.trim()
    ) {
      toast.error("Please fill all required fields!");
      return;
    }

    // Validate at least one link is properly filled
    if (!item.links?.[0]?.title?.trim() || !item.links?.[0]?.url?.trim()) {
      toast.error("Please add at least one valid link!");
      return;
    }

    // Get the current video section
    const lastItem = courseContentData[courseContentData.length - 1];
    const newVideoSection = lastItem?.videoSection || "Untitled Section";

    const newContent = {
      videoUrl: "",
      title: "",
      description: "",
      videoSection: newVideoSection,
      links: [{ title: "", url: "" }],
      videoLength: "",
    };

    setCourseContentData([...courseContentData, newContent]);
  };

  const addNewSection = () => {
    // Get the last content item
    const lastContent = courseContentData[courseContentData.length - 1];

    // Validate the last content before adding new section
    if (
      !lastContent?.title?.trim() ||
      !lastContent?.description?.trim() ||
      !lastContent?.videoUrl?.trim()
    ) {
      toast.error("Please complete the current section first!");
      return;
    }

    // Validate links in last content
    if (
      !lastContent?.links?.[0]?.title?.trim() ||
      !lastContent?.links?.[0]?.url?.trim()
    ) {
      toast.error("Please add at least one valid link to the current section!");
      return;
    }

    const newSectionNumber = activeSection + 1;
    const newContent = {
      videoUrl: "",
      title: "",
      description: "",
      videoSection: `Untitled Section ${newSectionNumber}`,
      links: [{ title: "", url: "" }],
      videoLength: "",
    };

    setActiveSection(newSectionNumber);
    setCourseContentData([...courseContentData, newContent]);
  };

  const prevButton = () => {
    setActive(active - 1);
  };
  console.log("courseContentData", courseContentData);

  const validateCourseContent = (item) => {
    if (
      !item.videoUrl?.trim() ||
      !item.title?.trim() ||
      !item.description?.trim()
    ) {
      toast.error("Please fill all required fields!");
      return false;
    }

    if (isNaN(item.videoLength) || Number(item.videoLength) <= 0) {
      toast.error("Please enter a valid video length!");
      return false;
    }

    // Validate each link
    for (const link of item.links) {
      if (!link.title?.trim() || !link.url?.trim()) {
        toast.error("Please fill all link fields!");
        return false;
      }
    }

    return true;
  };

  const handleOptions = async () => {
    if (courseContentData.length === 0) {
      toast.error("Please add at least one course content!");
      return;
    }

    // Validate all course content before proceeding
    for (const item of courseContentData) {
      if (!validateCourseContent(item)) {
        return;
      }
    }

    try {
      await handleSubmit(); // wait for handleSubmit to complete
      setActive(active + 1);
    } catch (error) {
      console.error("Error submitting course content:", error);
      toast.error("Error saving course content");
    }
  };

  return (
    <div className="w-[80%] m-auto mt-24 p-3">
      <form>
        {courseContentData?.map((item, index) => {
          const showSectionInput =
            index === 0 ||
            item.videoSection !== courseContentData[index - 1].videoSection;

          return (
            <>
              <div
                className={`w-full bg-[#cdc8c817] p-4 ${
                  showSectionInput ? "mt-10" : "mb-0"
                }`}
              >
                {showSectionInput && (
                  <>
                    <div className="flex w-full items-center">
                      <input
                        type="text"
                        className={`text-[20px] ${
                          item.videoSection === "Untitled Section"
                            ? "w-[170px]"
                            : "w-min"
                        } font-Poppins cursor-pointer dark:text-white text-black bg-transparent outline-none`}
                        value={item.videoSection}
                        onChange={(e) => {
                          const updateData = [...courseContentData];
                          updateData[index] = {
                            ...updateData[index],
                            videoSection: e.target.value,
                          };
                          setCourseContentData(updateData);
                        }}
                      />
                      <BiSolidPencil className="cursor-pointer dark:text-white text-black" />
                    </div>
                    <br />
                  </>
                )}
                <div className="flex w-full items-center justify-between my-0">
                  {isCollapsed[index] ? (
                    <>
                      {item.title ? (
                        <p className="font-Poppins dark:text-white text-black">
                          {index + 1}. {item.title}
                        </p>
                      ) : (
                        <></>
                      )}
                    </>
                  ) : (
                    <div></div>
                  )}

                  {/* arrow button for collapsed video content */}
                  <div className="flex items-center">
                    <AiOutlineDelete
                      className={`dark:text-white text-[20px] mr-2 text-black ${
                        index > 0 ? "cursor-pointer" : "cursor-no-drop"
                      }`}
                      onClick={() => {
                        if (index > 0) {
                          const updatedData = [...courseContentData];
                          updatedData.splice(index, 1);
                          setCourseContentData(updatedData);
                        }
                      }}
                    />
                    <MdOutlineKeyboardArrowDown
                      fontSize="large"
                      className="dark:text-white text-black"
                      style={{
                        transform: isCollapsed[index]
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                      }}
                      onClick={() => handleCollapseToggle(index)}
                    />
                  </div>
                </div>
                {!isCollapsed[index] && (
                  <>
                    <div className="my-3">
                      <label className={styles.label}>Video Title</label>
                      <input
                        type="text"
                        placeholder="Project Plan..."
                        className={`${styles.input}`}
                        value={item.title}
                        onChange={(e) => {
                          const updatedData = [...courseContentData];
                          updatedData[index] = {
                            ...updatedData[index],
                            title: e.target.value,
                          };
                          setCourseContentData(updatedData);
                        }}
                      />
                    </div>
                    <div className="mb-3">
                      <label className={styles.label}>Video Url</label>
                      <input
                        type="text"
                        placeholder="https://"
                        className={`${styles.input}`}
                        value={item.videoUrl}
                        onChange={(e) => {
                          const updatedData = [...courseContentData];
                          updatedData[index] = {
                            ...updatedData[index],
                            videoUrl: e.target.value,
                          };
                          setCourseContentData(updatedData);
                        }}
                      />
                    </div>
                    <div className="mb-3">
                      <label className={styles.label}>
                        Video Length (in minutes)
                      </label>
                      <input
                        type="number"
                        placeholder="20"
                        className={`${styles.input}`}
                        value={item.videoLength}
                        onChange={(e) => {
                          const updatedData = [...courseContentData];
                          updatedData[index] = {
                            ...updatedData[index],
                            videoLength: e.target.value,
                          };
                          setCourseContentData(updatedData);
                        }}
                      />
                    </div>
                    <div className="mb-3">
                      <label className={styles.label}>Video Description</label>
                      <textarea
                        rows={8}
                        cols={30}
                        placeholder="adjflsajfd..."
                        className={`${styles.input} !h-min py-2`}
                        value={item.description}
                        onChange={(e) => {
                          const updatedData = [...courseContentData];
                          updatedData[index] = {
                            ...updatedData[index],
                            description: e.target.value,
                          };
                          setCourseContentData(updatedData);
                        }}
                      />
                      <br />
                    </div>
                    {item?.links?.map((link, linkIndex) => (
                      <div className="mb-2 block" key={index}>
                        <div className="w-full flex items-center justify-between">
                          <label htmlFor="" className={`${styles.label}`}>
                            Link {linkIndex + 1}
                          </label>
                          <AiOutlineDelete
                            className={`${
                              linkIndex === 0
                                ? "cursor-no-drop"
                                : "cursor-pointer"
                            } text-black dark:text-white text-[20px]`}
                            onClick={() => {
                              linkIndex === 0
                                ? null
                                : handleRemoveLink(index, linkIndex);
                            }}
                          />
                        </div>
                        <input
                          type="text"
                          placeholder="Source Code... (Link title)"
                          className={`${styles.input}`}
                          value={link.title}
                          onChange={(e) => {
                            const updatedData = [...courseContentData];
                            updatedData[index] = {
                              ...updatedData[index],
                              links: updatedData[index].links.map((link, i) => {
                                if (i === linkIndex) {
                                  return {
                                    ...link,
                                    title: e.target.value,
                                  };
                                }
                                return link;
                              }),
                            };
                            setCourseContentData(updatedData);
                          }}
                        />
                        <input
                          type="url"
                          placeholder="Source Code... (Link url)"
                          className={`${styles.input}`}
                          value={link.url}
                          onChange={(e) => {
                            const updatedData = [...courseContentData];
                            // updatedData[index].links[linkIndex].url =
                            //   e.target.value;
                            updatedData[index] = {
                              ...updatedData[index],
                              links: updatedData[index].links.map((link, i) => {
                                if (i === linkIndex) {
                                  return {
                                    ...link,
                                    url: e.target.value,
                                  };
                                }
                                return link;
                              }),
                            };
                            setCourseContentData(updatedData);
                          }}
                        />
                      </div>
                    ))}
                    <br />
                    {/* add link button */}
                    <div className="inline-block mb-4">
                      <p
                        className="flex items-center text-[18px] dark:text-white text-black cursor-pointer"
                        onClick={() => handleAddLink(index)}
                      >
                        <BiSolidBank className="mr-2" /> Add Link
                      </p>
                    </div>
                  </>
                )}
                <br />
                {/* add new content */}
                {index === courseContentData.length - 1 && (
                  <div>
                    <p
                      className="flex items-center text-[18px] dark:text-white text-black cursor-pointer"
                      onClick={(e) => newContentHandler(item)}
                    >
                      <AiOutlinePlusCircle className="mr-2" /> Add New Content
                    </p>
                  </div>
                )}
              </div>
            </>
          );
        })}
        <br />
        <div
          className="flex items-center text-[20px] dark:text-white text-black cursor-pointer"
          onClick={() => addNewSection()}
        >
          <AiOutlinePlusCircle className="mr-2" /> Add New Section
        </div>
      </form>
      <br />
      <div className="w-full flex items-center justify-between">
        <div
          className="w-[40%] 800px:w-[180px] flex items-center justify-center h-[40px] bg-[#37a39a] text-center text-[#fff] rounded mt-8 cursor-pointer"
          onClick={() => prevButton()}
        >
          Prev
        </div>
        <div
          className="w-[40%] ml-8 800px:w-[180px] flex items-center justify-center h-[40px] bg-[#37a39a] text-center text-[#fff] rounded mt-8 cursor-pointer"
          onClick={() => handleOptions()}
        >
          Next
        </div>
      </div>
      <br />
      <br />
      <br />
    </div>
  );
};

export default CourseContent;
