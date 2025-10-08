"use client";
import { useRouter } from "next/navigation";
import useUserAuth from "./userAuth";
import React, { useEffect, useState } from "react";

export default function Protected({ children }) {
  const isAuthenticated = useUserAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/"); // Redirect if not authenticated
    } else {
      setIsLoading(false); // Stop loading once authenticated
    }
  }, [isAuthenticated, router]);
  return <>{children}</>;
}