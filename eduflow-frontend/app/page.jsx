  "use client";
  import React, { useState, useEffect, useRef } from "react";
  import ReactMarkdown from "react-markdown";
  import remarkGfm from "remark-gfm";
  import Heading from "./utils/Heading";
  import Footer from "./component/Footer";
  import Header from "./component/Header";
  import Hero from "./component/Route/Hero";
  import Courses from "./component/Route/Courses";
  import Reviews from "./component/Route/Reviews";
  import Faq from "./component/Faq/Faq";
  import Loader from "./component/Loder";
  import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
  } from "./component/ui/card";
  import { Button } from "./component/ui/button";
  import { Input } from "./component/ui/input";
  import { ScrollArea } from "./component/ui/scroll-area";
  import {
    X,
    MessageCircle,
    Send,
    Loader2,
    ArrowDownCircleIcon,
  } from "lucide-react";
  import { motion, AnimatePresence } from "framer-motion";
  import { useChat } from "@ai-sdk/react";
import { useGetUsersAllCoursesQuery } from "@/redux/features/courses/courseApi";

  const Page = () => {
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [showChatIcon, setShowChatIcon] = useState(false);
    const chatIconRef = useRef(null);
    const [open, setOpen] = useState(false);
    const [activeItem, setActiveItem] = useState(0);
    const { data: courses } = useGetUsersAllCoursesQuery();
    const [route, setRoute] = useState("Login");
    const [isLoad, setisLoad] = useState(false);
    const {
      messages,
      input,
      handleInputChange,
      handleSubmit,
      isLoading,
      stop,
      reload,
      error,
    } = useChat({ api: "/api/gemini" });
    const scrollRef = useRef(null);                                             

    const welcomemessage = {
      role: "system",
      content: `Welcome to EduFlow! How can I assist you today?`,
    };

    useEffect(() => {
      const handleScroll = () => {
        if (window.scrollY > 100) {
          setShowChatIcon(true);
        } else {
          setShowChatIcon(false);
          setIsChatOpen(false);
        }
      };

      handleScroll();

      window.addEventListener("scroll", handleScroll);
      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }, []);

    const toggleChat = () => {
      setIsChatOpen(!isChatOpen);
    };

    useEffect(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, [messages]);

    return (
      <>
        {isLoad ? (
          <Loader />
        ) : (
          <div>
            <Heading
              title="EduFlow"
              description="EduFlow is a platform for students to learn and get help from teachers"
              keywords="Programming, MERN, Redux, Machine Learning"
            />
            <Header
              open={open}
              setOpen={setOpen}
              activeItem={activeItem}
              setRoute={setRoute}
              route={route}
              SetisLoad={setisLoad}
              courses={courses}
            />
            <Hero />
            <Courses />
            <Reviews />
            <Faq />
            <Footer />
            <AnimatePresence>
              {showChatIcon && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 100 }}
                  transition={{ duration: 0.2 }}
                  className="fixed bottom-8 right-3 z-50"
                >
                  <Button
                    ref={chatIconRef}
                    size="icon"
                    onClick={toggleChat}
                    className="rounded-full size-14 p-2 shadow-lg"
                  >
                    {!isChatOpen ? <MessageCircle /> : <ArrowDownCircleIcon />}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
            <AnimatePresence>
              {isChatOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="fixed bottom-20 right-4 z-50 w-[95%] md:w-[500px]"
                >
                  <Card className="border-2 bg-white">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                      <CardTitle className="text-lg font-bold text-black">
                        Chat with EduFlow AI
                      </CardTitle>
                      <Button
                        onClick={toggleChat}
                        size="sm"
                        variant="ghost"
                        className="px-2 py-0"
                      >
                        <X className="size-12 text-black" />
                        <span className="sr-only">Close Chat</span>
                      </Button>
                    </CardHeader>
                    <CardContent>
                      <ScrollArea className="h-[300px] pr-4">
                        <div
                          className={`mb-4 ${welcomemessage.role === "user" ? "text-right" : "text-left"}`}
                        >
                          <div
                            className={`inline-block text-black p-3 rounded-lg ${welcomemessage.role === "user" ? "bg-black text-white" : "bg-gray-300"}`}
                          >
                            <ReactMarkdown children={welcomemessage.content} />
                          </div>
                        </div>
                        {messages?.map((message, index) => (
                          <div
                            key={index}
                            className={`mb-4 ${message.role === "user" ? "text-right" : "text-left"}`}
                          >
                            <div
                              className={`inline-block text-black p-3 rounded-lg ${message.role === "user" ? "bg-black text-white" : "bg-gray-300"}`}
                            >
                              <ReactMarkdown
                                children={message.content}
                                remarkPlugins={[remarkGfm]}
                                components={{
                                  code({
                                    node,
                                    inline,
                                    className,
                                    children,
                                    ...props
                                  }) {
                                    return inline ? (
                                      <code
                                        {...props}
                                        className="bg-gray-200 px-1 rounded"
                                      >
                                        {children}
                                      </code>
                                    ) : (
                                      <pre
                                        {...props}
                                        className="bg-gray-200 p-2 rounded"
                                      >
                                        <code>{children}</code>
                                      </pre>
                                    );
                                  },
                                  ul: ({ children }) => (
                                    <ul className="list-disc ml-4">{children}</ul>
                                  ),
                                  ol: ({ children }) => (
                                    <li className="list-decimal ml-4">
                                      {children}
                                    </li>
                                  ),
                                }}
                              />
                            </div>
                          </div>
                        ))}
                        {isLoading && (
                          <div className="w-full items-center justify-center flex gap-3">
                            <Loader2 className="animate-spin h-5 w-5 text-sky-600" />
                          </div>
                        )}
                        {error && (
                          <div className="w-full items-center justify-center flex flex-col gap-3 text-red-600 mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
                            <div className="font-semibold">Error:</div>
                            <div className="text-sm text-center">
                              {error?.message || 
                               error?.error?.message || 
                               (typeof error === 'string' ? error : error?.toString()) || 
                               "An error occurred. Please try again."}
                            </div>
                            <button
                              className="underline text-blue-600 hover:text-blue-800 mt-2"
                              type="button"
                              onClick={() => {
                                reload();
                              }}
                            >
                              Retry
                            </button>
                          </div>
                        )}
                        <div ref={scrollRef}></div>
                      </ScrollArea>
                    </CardContent>
                    <CardFooter>
                      <form
                        onSubmit={handleSubmit}
                        className="flex w-full items-center space-x-2"
                      >
                        <Input
                          value={input}
                          onChange={handleInputChange}
                          className="flex-1 text-black"
                          placeholder="Type your message here..."
                        />
                        <Button
                          type="submit"
                          className="size-9"
                          disabled={isLoading}
                          size="icon"
                        >
                          <Send className="size-4" />
                        </Button>
                      </form>
                    </CardFooter>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </>
    );
  };

  export default Page;
