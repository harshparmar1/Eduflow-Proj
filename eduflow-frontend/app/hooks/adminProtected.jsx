"use client";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import Loader from "../component/Loder";

export default function AdminProtected({ children }) {
  const { user } = useSelector((state) => state.auth);
  const router = useRouter();

  useEffect(() => {
    if (!user?.role || user.role !== "admin") {
      router.replace("/"); // Use replace to avoid back navigation
    }
  }, [user, router]);

  if (!user) return <Loader />; // Show loader if user is undefined

  return user.role === "admin" ? (
    children
  ) : (
    <div className="flex flex-col items-center justify-center h-screen">
      <p className="text-xl font-semibold text-red-500">Access Denied</p>
      <Link href="/" className="text-blue-500 mt-2">
        Go to Home
      </Link>
    </div>
  );
}
