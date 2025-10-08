"use client";
import "./globals.css";
import { Poppins } from "next/font/google";
import { Josefin_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { Provider } from "./Provider";
import { SessionProvider } from "next-auth/react";
import React, { useEffect, Suspense } from "react";
import {
  useLoadUserQuery,
  useRefreshTokenQuery,
} from "@/redux/features/api/apiSlice";
import socketIO from "socket.io-client";
import PropTypes from "prop-types";
import Loader from "./component/Loder";
import ThemeProvider from "./utils/theme-provider";

const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI || "";
export const socketId = socketIO(ENDPOINT, {
  transports: ["websocket"],
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  timeout: 20000,
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-Poppins",
  display: "swap",
});

const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-Josefin",
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${josefin.variable} !bg-white bg-no-repeat dark:bg-gradient-to-b dark:from-gray-900 dark:to-black duration-300`}
      >
        <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
        <Provider>
          <SessionProvider>
            <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
              <Suspense fallback={<Loader />}>
                <Custom>{children}</Custom>
              </Suspense>
              <Toaster position="top-center" reverseOrder={false} />
            </ThemeProvider>
          </SessionProvider>
        </Provider>
      </body>
    </html>
  );
}

RootLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

const Custom = ({ children }) => {
  const { isLoading, data } = useLoadUserQuery(
    {},
    {
      refetchOnMountOrArgChange: false,
      staleTime: 6000,
    }
  );
  const { refetch } = useRefreshTokenQuery(
    {},
    {
      refetchOnMountOrArgChange: false,
      staleTime: 6000,
    }
  );

  useEffect(() => {
    const handleConnection = () => {};
    socketId.on("connection", handleConnection);
    return () => socketId.off("connection", handleConnection);
  }, []);

  if (isLoading) return <Loader />;
  return <>{children}</>;
};

Custom.propTypes = {
  children: PropTypes.node.isRequired,
};
