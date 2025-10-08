import { styles } from "@/app/styles/styles";
import React from "react";
import toast from "react-hot-toast";
import { MdAddCircleOutline } from "react-icons/md";

const CourseData = ({
  benefits,
  setBenefits,
  prerequisites,
  setPrerequisites,
  active,
  setActive,
}) => {
  const handleBenefitChange = (index, value) => {
    const updatedBenefits = benefits.map((benefit, i) =>
      i === index ? { ...benefit, title: value } : benefit
    );
    setBenefits(updatedBenefits);
  };

  const handlePrerequisiteChange = (index, value) => {
    const updatedPrerequisites = prerequisites.map((prerequisite, i) =>
      i === index ? { ...prerequisite, title: value } : prerequisite
    );
    setPrerequisites(updatedPrerequisites);
  };

  const handleAddBenefits = () => {
    setBenefits([...benefits, { title: "" }]);
  };

  const handleAddPrerequisites = () => {
    setPrerequisites([...prerequisites, { title: "" }]);
  };

  const handlePrev = () => {
    setActive(active - 1);
  };

  const handleNext = () => {
    if (benefits.at(-1)?.title && prerequisites.at(-1)?.title) {
      setActive(active + 1);
    } else {
      toast.error("Please fill in all fields to proceed!");
    }
  };

  return (
    <div className="w-[80%] m-auto mt-24">
      {/* Benefits Section */}
      <div>
        <label className={`${styles.label} text-[20px]`}>
          What are the benefits of taking this course?
        </label>
        <br />
        {benefits.map((benefit, index) => (
          <input
            key={index}
            type="text"
            name="benefits"
            placeholder="e.g., Build a full stack LMS Platform"
            required
            className={`${styles.input} my-2`}
            value={benefit.title}
            onChange={(e) => handleBenefitChange(index, e.target.value)}
          />
        ))}
        <MdAddCircleOutline
          className="mt-2 cursor-pointer w-8"
          onClick={handleAddBenefits}
        />
      </div>

      {/* Prerequisites Section */}
      <br />
      <div>
        <label className={`${styles.label} text-[20px]`}>
          What are the prerequisites for this course?
        </label>
        <br />
        {prerequisites.map((prerequisite, index) => (
          <input
            key={index}
            type="text"
            name="prerequisites"
            placeholder="e.g., Basic knowledge of the MERN stack"
            required
            className={`${styles.input} my-2`}
            value={prerequisite.title}
            onChange={(e) => handlePrerequisiteChange(index, e.target.value)}
          />
        ))}
        <MdAddCircleOutline
          className="mt-2 cursor-pointer w-8"
          onClick={handleAddPrerequisites}
        />
      </div>

      {/* Navigation Buttons */}
      <div className="w-full flex items-center justify-between mt-8">
        <button
          className="w-[40%] 800px:w-[180px] flex justify-center items-center h-[40px] bg-[#37a39a] text-white rounded cursor-pointer"
          onClick={handlePrev}
        >
          Prev
        </button>
        <button
          className="w-[40%] ml-8 800px:w-[180px] flex justify-center items-center h-[40px] bg-[#37a39a] text-white rounded cursor-pointer"
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default CourseData;
