"use client";
import React, { useState, useEffect } from "react";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: "/assets/banner1.png",
      title: "Learn from the Best",
      description: "Discover top-quality courses from expert instructors",
    },
    {
      image: "/assets/banner2.png",
      title: "Advance Your Career",
      description: "Gain the skills you need to succeed",
    },
    {
      image: "/assets/banner3.png",
      title: "Learn Anywhere",
      description: "Study at your own pace, on any device",
    },
    {
      image: "/assets/banner4.png",
      title: "Join Our Community",
      description: "Connect with learners worldwide",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative w-full h-[calc(100vh-80px)] overflow-hidden">
      {/* Carousel Container */}
      <div
        className="relative w-full h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className="absolute top-0 left-0 w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: "cover",
              transform: `translateX(${index * 100}%)`,
            }}
          >
            {/* Overlay */}
            {/* <div className="absolute inset-0 bg-black/50 dark:bg-black/70" /> */}

            {/* Content */}
            {/* <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 transition-colors">
                {slide.title}
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl transition-colors">
                {slide.description}
              </p>
              <Link
                href="/courses"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full 
                          transition-all transform hover:scale-105 text-lg font-semibold"
              >
                Explore Courses
              </Link>
            </div> */}
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full 
                 bg-white/30 hover:bg-white/50 transition-all"
      >
        <BsChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full 
                 bg-white/30 hover:bg-white/50 transition-all"
      >
        <BsChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              currentSlide === index
                ? "bg-white scale-110"
                : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;
