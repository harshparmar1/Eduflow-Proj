"use client";
import React, { useState } from "react";
import Heading from "../utils/Heading";
import Header from "../component/Header";
import About from "./About";
import Footer from "../component/Footer";

const Page = ({setisLoad}) => {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(2);
  const [route, setRoute] = useState("Login");

  return (
    <div className="min-h-screen">
      <Heading
        title="About Us - EduFlow"
        description="EduFlow is a next-generation Learning Management System (LMS) empowering learners worldwide."
        keywords="online learning, programming, LMS, education"
      />
      <Header
        open={open}
        setOpen={setOpen}
        activeItem={activeItem}
        setRoute={setRoute}
        route={route}
      />
      <br />
      <About setisLoad={setisLoad}/>
      <br />
      <Footer />
    </div>
  );
};

export default Page;
