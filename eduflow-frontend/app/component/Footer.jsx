import Link from "next/link";
import React from "react";

const Footer = () => {
  return (
    <footer>
      <div className="border border-[#0000000e] dark:border-[#ffffff1e]" />
      <br />
      <div className="w-[95%] 800px:w-full 800px:max-w-[85%] mx-auto px-2 sm:px-2 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-[20px] font-semibold text-black dark:text-white">
              About
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/about"
                  prefetch={true}
                  className="text-base text-black dark:text-gray-300 dark:hover:text-white"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/policy"
                  prefetch={true}
                  className="text-base text-black dark:text-gray-300 dark:hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  prefetch={true}
                  className="text-base text-black dark:text-gray-300 dark:hover:text-white"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="text-[20px] font-semibold text-black dark:text-white">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/courses"
                  prefetch={true}
                  className="text-base text-black dark:text-gray-300 dark:hover:text-white"
                >
                  Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/profile"
                  prefetch={true}
                  className="text-base text-black dark:text-gray-300 dark:hover:text-white"
                >
                  My Account
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  prefetch={true}
                  className="text-base text-black dark:text-gray-300 dark:hover:text-white"
                >
                  Course Dashboard
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="text-[20px] font-semibold text-black dark:text-white">
              Social Links
            </h3>
            <ul className="space-y-4">
              <li>
                <Link
                  href="https://youtube.com"
                  prefetch={true}
                  target="_blank"
                  className="text-base text-black dark:text-gray-300 dark:hover:text-white"
                >
                  YouTube
                </Link>
              </li>
              <li>
                <Link
                  href="https://instagram.com"
                  prefetch={true}
                  target="_blank"
                  className="text-base text-black dark:text-gray-300 dark:hover:text-white"
                >
                  Instagram
                </Link>
              </li>
              <li>
                <Link
                  href="https://github.com"
                  prefetch={true}
                  target="_blank"
                  className="text-base text-black dark:text-gray-300 dark:hover:text-white"
                >
                  GitHub
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-[20px] font-semibold text-black dark:text-white">
              Contact Info
            </h3>
            <br />
            <p className="pb-2 text-base text-black dark:text-gray-300 dark:hover:text-white">
              Call us: 0435435093485
            </p>
            <p className="pb-2 text-base text-black dark:text-gray-300 dark:hover:text-white">
              Email: support@eduflow.com
            </p>
            <p className="pb-2 text-base text-black dark:text-gray-300 dark:hover:text-white">
              Address: 123 EduFlow St, City, Country
            </p>
          </div>
        </div>
        <br />
        <p className="text-center text-black dark:text-white">
          Copyright © 2025 EduFlow | All Rights Reserved
        </p>
      </div>
      <br />
    </footer>
  );
};

export default Footer;
