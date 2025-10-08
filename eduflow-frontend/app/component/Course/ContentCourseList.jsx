import React, { useState } from "react";
import { BiSolidChevronDown, BiSolidChevronUp } from "react-icons/bi";
import { MdOutlineOndemandVideo } from "react-icons/md";

const ContentCourseList = ({ data, activeVideo, setActiveVideo, isDemo }) => {
  const [visibleSections, setVisibleSections] = useState(new Set());

  const videoSections = [];
  data?.forEach((item) => {
    if (item.videoSection && !videoSections.includes(item.videoSection)) {
      videoSections.push(item.videoSection);
    }
  });

  let totalCount = 0;

  const toggleSection = (section) => {
    const newVisibleSections = new Set(visibleSections);
    if (newVisibleSections.has(section)) {
      newVisibleSections.delete(section);
    } else {
      newVisibleSections.add(section);
    }
    setVisibleSections(newVisibleSections);
  };

  return (
    <div
      className={`w-full bg-white dark:bg-gray-900 ${!isDemo ? "px-4 py-3 rounded-lg shadow-lg" : ""}`}
    >
      {videoSections.map((section) => {
        const isSectionVisible = visibleSections.has(section);
        const sectionVideos = data.filter(
          (item) => item.videoSection === section
        );
        const sectionVideoCount = sectionVideos.length;
        const sectionVideoLength = sectionVideos.reduce(
          (total, item) => total + item.videoLength,
          0
        );
        const sectionStartIndex = totalCount;
        totalCount += sectionVideoCount;
        const sectionContentHours = sectionVideoLength / 60;

        return (
          <div
            className={`${!isDemo && "border-b border-[#ffffff1a] pb-2"} mb-4`}
            key={section}
          >
            <div className="w-full flex justify-between items-center">
              <h2 className="text-[20px] font-[600] text-black dark:text-white">
                {section}
              </h2>
              <button
                className="mr-2 cursor-pointer text-black dark:text-white"
                onClick={() => toggleSection(section)}
              >
                {isSectionVisible ? (
                  <BiSolidChevronUp size={20} />
                ) : (
                  <BiSolidChevronDown size={20} />
                )}
              </button>
            </div>
            <h5 className="text-[16px] text-black dark:text-[#a1a1a1]">
              {sectionVideoCount} Lesson{" "}
              {sectionVideoLength < 60
                ? sectionVideoLength
                : sectionContentHours.toFixed(2)}{" "}
              {sectionVideoLength > 60 ? "hours" : "minutes"}
            </h5>
            <br />
            {isSectionVisible && (
              <div className="w-full">
                {sectionVideos.map((item, index) => {
                  const videoIndex = sectionStartIndex + index;
                  const contentLength = item.videoLength / 60;
                  return (
                    <div
                      className={`w-full ${
                        videoIndex === activeVideo
                          ? "bg-slate-800 dark:bg-slate-600"
                          : "hover:bg-slate-100 dark:hover:bg-slate-800"
                      } cursor-pointer transition-all p-2 rounded-lg mb-2`}
                      key={item._id}
                      onClick={() =>
                        !isDemo ? setActiveVideo(videoIndex) : null
                      }
                    >
                      <div className="flex items-start">
                        <MdOutlineOndemandVideo
                          size={25}
                          className="mr-2"
                          color="#1cdada"
                        />
                        <h1
                          className={`text-[16px] leading-tight ${
                            videoIndex === activeVideo
                              ? "text-white"
                              : "text-black dark:text-white"
                          }`}
                        >
                          {item.title}
                        </h1>
                      </div>
                      <h5
                        className={`pl-8 text-[14px] ${
                          videoIndex === activeVideo
                            ? "text-white"
                            : "text-black dark:text-[#a1a1a1]"
                        }`}
                      >
                        {item.videoLength > 60
                          ? contentLength.toFixed(2)
                          : item.videoLength}{" "}
                        {item.videoLength > 60 ? "hours" : "minutes"}
                      </h5>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ContentCourseList;
