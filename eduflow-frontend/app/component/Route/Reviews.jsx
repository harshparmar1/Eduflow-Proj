import { styles } from "@/app/styles/styles";
import Image from "next/image";
import React from "react";
import ReviewsCard from "../Reviews/ReviewsCard";

// Improved LMS-style reviews
export const reviews = [
  {
    name: "John Doe",
    avatar: "https://randomuser.me/api/portraits/men/2.jpg",
    profession: "Software Engineering Student | MIT",
    comment:
      "This platform has been a game-changer for me! The structured courses and hands-on projects have helped me improve my coding skills tremendously. Highly recommended for anyone looking to level up their career.",
  },
  {
    name: "Emily Smith",
    avatar: "https://randomuser.me/api/portraits/women/3.jpg",
    profession: "Marketing Specialist | Harvard University",
    comment:
      "The digital marketing courses provided here are top-notch. The interactive content and real-world examples made learning fun and engaging. I landed my dream job thanks to these courses!",
  },
  {
    name: "Michael Johnson",
    avatar: "https://randomuser.me/api/portraits/men/4.jpg",
    profession: "Data Scientist | Stanford University",
    comment:
      "I love how detailed and well-structured the data science courses are. The combination of theory and practical applications helped me master Python and machine learning effectively.",
  },
  {
    name: "Sophia Davis",
    avatar: "https://randomuser.me/api/portraits/women/5.jpg",
    profession: "UX/UI Designer | Google",
    comment:
      "The UX/UI design bootcamp exceeded my expectations! The lessons were clear, and the hands-on assignments made me feel job-ready. I'm now working at Google as a UX designer!",
  },
  {
    name: "Daniel Martinez",
    avatar: "https://randomuser.me/api/portraits/men/6.jpg",
    profession: "Cybersecurity Analyst | Microsoft",
    comment:
      "The cybersecurity courses provided me with deep insights into ethical hacking and network security. The certifications offered here added great value to my resume.",
  },
  {
    name: "Olivia Wilson",
    avatar: "https://randomuser.me/api/portraits/women/7.jpg",
    profession: "AI Researcher | OpenAI",
    comment:
      "I was able to build AI models from scratch thanks to the in-depth deep learning courses. The mentorship and community support were invaluable in my learning journey!",
  },
];

const Reviews = () => {
  return (
    <div className="w-[90%] 800px:w-[85%] m-auto">
      <div className="w-full 800px:flex items-center">
        {/* Text Section */}
        <div className="800px:w-[50%] w-full">
          <h3 className={`${styles.title} 800px:!text-[40px]`}>
            Our Students Are <span className="text-gradient">Our Strength</span>
            <br />
            See What They Say About Us
          </h3>
          <p className={`${styles.label}`}>
            Thousands of students have transformed their careers with our
            industry-leading courses. Whether you're learning to code, dive into
            data science, or master digital marketing, our platform is designed
            to help you succeed. Read what our learners have to say!
          </p>
        </div>
      </div>

      <br />
      <br />

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 gap-[25px] md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 xl:gap-[35px] mb-12">
        {reviews.map((review, index) => (
          <ReviewsCard item={review} key={index} />
        ))}
      </div>
    </div>
  );
};

export default Reviews;
