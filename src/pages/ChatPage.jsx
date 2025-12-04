// ChatPage.jsx
import { useState, useRef } from "react";
import Sidebar from "../components/Sidebar";
import ThemeToggle from "../components/ThemeToggle";
import MessageBubble from "../components/MessageBubble";
import ChatInput from "../components/ChatInput";
import { useTheme } from "../context/ThemeContext";
import VisualizationPanel from "../components/VisualizationPanel";
import { sendChatToApi } from "../api/chatApi";

const ChatPage = () => {
  const { theme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [lastVisualization, setLastVisualization] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [historyVersion, setHistoryVersion] = useState(0);
  const chatEndRef = useRef(null);

  const isInitial = messages.length === 0;

  const saveToHistory = (prompt, resp) => {
    const entry = {
      id: crypto.randomUUID(),
      prompt,
      responseSummary: resp.summary,
      sentiment: resp.sentiment,
      timestamp: resp.timestamp,
      hasFile: !!resp.fileName,
    };
    const existing = JSON.parse(localStorage.getItem("aiHistory") || "[]");
    localStorage.setItem("aiHistory", JSON.stringify([entry, ...existing]));
    setHistoryVersion((v) => v + 1);
  };

  // NEW CHAT: reset to initial state
  const handleNewChat = () => {
    setMessages([]);
    setLastVisualization(null);
    setIsLoading(false);
  };

  // keep same signature that ChatInput uses: (msg, attachedFile)
  const sendMessage = async (msg, attachedFile) => {
    if (!msg.trim() && !attachedFile) return;

    const now = new Date().toISOString();
    const userMessage = { role: "user", text: msg, timestamp: now };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // REAL API CALL -> hits http://35.198.235.98:8000/chat via chatApi.js
      const apiResponse = await sendChatToApi({
        prompt: msg,
        file: attachedFile,
      });

      const aiMessage = {
        role: "assistant",
        text: apiResponse.aiText,
        timestamp: apiResponse.timestamp,
      };

      setMessages((prev) => [...prev, aiMessage]);

      setLastVisualization({
        summary: apiResponse.summary,
        sentiment: apiResponse.sentiment,
        keywords: apiResponse.keywords,
        chartData: apiResponse.chartData,
      });

      saveToHistory(msg, apiResponse);
    } catch (err) {
      console.error("Chat API error:", err);
      const errorMessage = {
        role: "assistant",
        text:
          "Something went wrong while contacting the API. Please try again later.",
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setTimeout(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    }
  };

  return (
    <div
      className={`flex h-screen w-full overflow-hidden transition-colors duration-300 ${
        theme === "dark" ? "bg-[#232323]" : "bg-white"
      }`}
    >
      <Sidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
        historyVersion={historyVersion}
        onNewChat={handleNewChat}
      />

      <div className="flex flex-col flex-1 relative">
        {/* Top Bar */}
        <div
          className={`flex justify-between items-center transition-colors duration-300 p-8 border-b ${
            theme === "dark"
              ? "bg-[#232323] border-gray-700"
              : "bg-white border-gray-200"
          }`}
        >
          <span
            className={`mx-auto text-2xl font-medium ${
              theme === "dark" ? "text-white" : "text-black"
            }`}
          ></span>
          <ThemeToggle />
        </div>

        {/* Main Content */}
        <div
          id="chatContainer"
          className={`
            flex-1
            ${
              !isInitial
                ? "overflow-auto p-8 pb-20 md:pb-0"
                : "flex flex-col items-center justify-center"
            }
            transition-all duration-300
            ${theme === "dark" ? "bg-[#232323]" : "bg-white"}
            w-full
            relative
          `}
        >
          {isInitial ? (
            <>
              <span
                className={`text-2xl font-medium ${
                  theme === "dark" ? "text-white" : "text-black"
                } transition-all`}
              >
                Ready when you are.
              </span>
              {/* Center input only on md+ screens, fixed bottom on small */}
              <div className="w-full max-w-3xl hidden md:block mt-8">
                <ChatInput sendMessage={sendMessage} centerInitial />
              </div>
            </>
          ) : (
            <>
              {messages.map((m, i) => (
                <MessageBubble key={`${m.timestamp || i}-${m.role}`} message={m} />
              ))}

              {isLoading && (
                <div className="mt-2 md:ml-80 text-xs text-gray-400">
                  Contacting API…
                </div>
              )}

              {/* Visualization panel under messages */}
              {lastVisualization && <VisualizationPanel {...lastVisualization} />}

              <div ref={chatEndRef} />
            </>
          )}
        </div>

        {/* Fixed input at bottom on small screens */}
        <div className="md:hidden w-full">
          <div
            className={`
              w-full
              fixed bottom-0 left-0 right-0 z-30
              p-2 bg-white dark:bg-[#232323] transition-all duration-300
            `}
          >
            <ChatInput sendMessage={sendMessage} centerInitial={isInitial} />
          </div>
        </div>

        {/* Desktop: bottom input when not initial */}
        {!isInitial && (
          <div className="w-full hidden md:block">
            <ChatInput sendMessage={sendMessage} />
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
