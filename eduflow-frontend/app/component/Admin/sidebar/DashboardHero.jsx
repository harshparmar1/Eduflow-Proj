"use client";
import React, { useState, useCallback } from "react";
import DashboardHeader from "./DashboardHeader";
import DashboardWidgets from "../Widgets/DashboardWidgets";

const DashboardHero = ({ isDashboard }) => {
  const [open, setOpen] = useState(false);

  // Memoized function to prevent unnecessary re-renders
  const toggleOpen = useCallback(() => setOpen((prev) => !prev), []);

  return (
    <>
      <DashboardHeader open={open} setOpen={toggleOpen} />
      {isDashboard && <DashboardWidgets open={open} />}
    </>
  );
};

export default React.memo(DashboardHero);
