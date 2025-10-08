"use client";
import React, { useState } from "react";
import Heading from "../utils/Heading";
import Header from "../component/Header";
import Footer from "../component/Footer";
import Faq from "../component/Faq/Faq";

const Page = () => {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(4);
  const [route, setRoute] = useState("Login");

  return (
    <div className="min-h-screen">
      <Heading
        title="Policy - ELearning"
        description="ELearning is a learning management system for helping programmers."
        keywords="programming, mern"
      />
      <Header
        open={open}
        setOpen={setOpen}
        activeItem={activeItem}
        setRoute={setRoute}
        route={route}
      />
      <br />
      <Faq />
      <br />
      <Footer />
    </div>
  );
};

export default Page;
