import { ThemeSwitcher } from "@/app/utils/ThemeSwitcher";
import {
  useGetAllNotificationQuery,
  useUpdateNotificationStatusMutation,
} from "@/redux/features/notifications/notificationsApi";
import React, {
  useEffect,
  useMemo,
  useCallback,
  useRef,
  useState,
} from "react";
import { IoMdNotificationsOutline } from "react-icons/io";
import socketIO from "socket.io-client";
import { format } from "timeago.js";

const ENDPOINT = process.env.NEXT_PUBLIC_SOCKET_SERVER_URI;
const socketId = socketIO(ENDPOINT, { transports: ["websocket"] });

const DashboardHeader = ({ open, setOpen }) => {
  const { data, refetch, isError } = useGetAllNotificationQuery(undefined, {
    refetchOnMountOrArgChange: true,
    pollingInterval: 2000, // Refetch every 5 seconds
  });
  const [updateNotificationStatus, { isSuccess }] =
    useUpdateNotificationStatusMutation();
  const [notification, setNotification] = useState([]);
  const [audio] = useState(
    new Audio(
      "https://res.cloudinary.com/dslbvrhou/video/upload/v1742540726/uf9ylzi2ca6prvaujmad_mnjiun.wav"
    )
  );

  const playerNotificationSound = () => {
    audio.play();
  };

  useEffect(() => {
    if (data) {
      setNotification(
        data.notifications.filter((item) => item.status === "unread")
      );
    }
    if (isSuccess) {
      refetch();
    }
    audio.load();
  }, [data, isSuccess]);

  useEffect(() => {
    socketId.on("newNotification", (data) => {
      playerNotificationSound();
    });
  }, []);

  const handleNotificationStatusChange = async (id) => {
    await updateNotificationStatus(id);
  };

  return (
    <div className="w-full flex items-center justify-end p-6 fixed top-5 z-50 right-0">
      <ThemeSwitcher />
      <div
        className="relative cursor-pointer m-2"
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => e.key === "Enter" && setOpen(!open)}
        aria-label={`Notifications ${notification.length > 0 ? `(${notification.length} unread)` : ""}`}
        role="button"
        tabIndex={0}
      >
        <IoMdNotificationsOutline className="text-2xl dark:text-white text-black" />
        {notification.length > 0 && (
          <span
            className="absolute -top-3 -right-2 bg-[#3ccba0] rounded-full w-[20px] h-[20px] text-[12px] flex items-center justify-center text-white"
            aria-live="polite"
          >
            {notification.length}
          </span>
        )}
      </div>

      {open && (
        <div
          className="w-[350px] h-[50vh] dark:bg-[#111c43] bg-white shadow-xl absolute top-16 z-[99999] rounded overflow-y-auto"
          role="dialog"
          aria-label="Notifications panel"
        >
          <h5 className="text-center text-[20px] font-Poppins text-black dark:text-white p-3">
            Notifications
          </h5>

          {notification.length > 0 ? (
            notification.map(({ _id, title, message, createdAt }) => (
              <div
                key={_id}
                className="dark:bg-[#2d3a4ea1] bg-[@00000013] font-Poppins border-b dark:border-b-[#ffffff47] border-b-[#0000000f] p-2"
              >
                <div className="flex justify-between">
                  <p className="text-black dark:text-white font-medium">
                    {title}
                  </p>
                  <button
                    className="text-blue-500 hover:underline text-sm"
                    onClick={() => handleNotificationStatusChange(_id)}
                  >
                    Mark as read
                  </button>
                </div>
                <p className="text-black dark:text-white">{message}</p>
                <p className="text-gray-500 text-[14px]">{format(createdAt)}</p>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 p-4">
              No new notifications
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default DashboardHeader;
