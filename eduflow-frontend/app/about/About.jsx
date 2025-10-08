"use client";
import React, { useState } from "react";
import { styles } from "../styles/styles";
import Loader from "../component/Loder";


const About = () => {
  const [isLoad, setisLoad] = useState(false);

  return (
    <div className="text-black dark:text-white">
      {isLoad ? (
        <Loader  />
      ) : (
        <div className="w-[95%] 800px:w-[85%] m-auto">
          <br />
          <h1 className={`${styles.title} 800px:!text-[45px]`}>
            What is <span className="text-gradient">EduFlow?</span>
          </h1>
          <br />
          <p className="text-[18px] font-Poppins">
            <b>
              <h1>Welcome to EduFlow :–</h1>
            </b>{" "}
            The Future of Learning At EduFlow, we believe that education should be
            accessible, engaging, and empowering for everyone. Our platform is
            designed to provide a seamless and interactive learning experience,
            whether you are a student looking to enhance your knowledge, a
            professional aiming to upskill, or an instructor eager to share
            expertise.
            <br />
            <br />
            <b>
              <h1>Who We Are:-</h1>
            </b>
            EduFlow is an innovative Learning Management System (LMS) that bridges
            the gap between learners and educators. Our mission is to create an
            online learning ecosystem that is intuitive, user-friendly, and packed
            with features that cater to both students and instructors. We are
            committed to revolutionizing education by integrating cutting-edge
            technology with high-quality content.
            <br />
            <br />
            <b>
              <h1>What We Offer:-</h1>
            </b>
            EduFlow provides a comprehensive e-learning environment where students
            can: Explore a wide range of courses – From beginner-friendly modules
            to advanced professional training. Learn at their own pace – With
            self-paced courses, live sessions, and interactive learning materials.
            Engage with instructors and peers – Through discussion forums,
            comments, and collaborative tools. Track their progress – With
            detailed analytics, certificates, and personalized recommendations.
            <br />
            <br />
            <b>
              <h1>For educators and course creators, we offer:-</h1>
            </b>{" "}
            A powerful course-building platform – With tools to create, manage,
            and sell online courses effortlessly. Student engagement features –
            Including quizzes, assignments, and interactive lessons. Revenue
            generation options – With seamless payment integration and course
            monetization.
            <br />
            <br />
            <b>
              <h1> Our Vision:-</h1>
            </b>{" "}
            At EduFlow, our vision is to reshape the way knowledge is shared and
            acquired. We aim to break down barriers to education by making
            learning more flexible, inclusive, and effective for all.
            <br />
            <br />
            <b>
              <h1>Why Choose EduFlow?</h1>
            </b>{" "}
            User-Centric Design – A sleek, intuitive interface for both learners
            and educators. Robust Technology – Built on a secure and scalable
            infrastructure for uninterrupted learning. Community-Driven Learning –
            An interactive platform where students and teachers connect. Support &
            Guidance – A dedicated support team to assist users every step of the
            way.
            <br />
            <br />
            Join EduFlow Today Whether you are a student eager to expand your
            knowledge or an instructor ready to inspire, EduFlow is here to make
            learning effortless and enjoyable. Join us in our mission to transform
            education and experience the power of knowledge like never before!
            <br />
            <br />
            Let’s learn, grow, and succeed together. 📚 EduFlow – Where Learning
            Never Stops! 🚀{" "}
          </p>
          <br />
          <br />
          <br />
          <br />
        </div>
      )}
    </div>
  );
};

export default About;
