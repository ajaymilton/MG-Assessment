import { useState, useRef } from "react";
import { useTheme } from "../context/ThemeContext";
import { FiArrowUp, FiPlus } from "react-icons/fi";

const ChatInput = ({ sendMessage, style }) => {
  const [input, setInput] = useState("");
  const [attachedFile, setAttachedFile] = useState(null); // { name, type, base64 }
  const { theme } = useTheme();
  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  const send = () => {
    if (!input.trim() && !attachedFile) return;

    // pass attached file along with message
    sendMessage(input, attachedFile);

    setInput("");
    setAttachedFile(null);

    if (textareaRef.current) {
      textareaRef.current.style.height = "48px"; // reset to initial
      textareaRef.current.style.overflowY = "hidden";
    }

    setTimeout(() => {
      const chat = document.getElementById("chatContainer");
      if (chat) chat.scrollTop = chat.scrollHeight;
    }, 50);
  };

  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const dataUrl = await fileToBase64(file); // data:<type>;base64,<...>
      const base64 = dataUrl.split(",")[1];

      // keep exact original name from file.name
      const fileObj = {
        name: file.name, // exact file name
        type: file.type, // mime type
        base64, // raw base64 without prefix
      };

      // append to localStorage array
      const existing = JSON.parse(localStorage.getItem("chatFiles") || "[]");
      localStorage.setItem("chatFiles", JSON.stringify([...existing, fileObj]));

      setAttachedFile(fileObj);
    } catch (err) {
      console.error("File error", err);
    } finally {
      e.target.value = "";
    }
  };

  const handlePlusClick = () => {
    fileInputRef.current?.click();
  };

  // Shift+Enter -> newline, Enter -> send
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      if (e.shiftKey) {
        return; // allow native newline
      }
      e.preventDefault();
      send();
    }
  };

  // Auto-grow textarea: start from initial height, grow until max, then scroll
  const handleInputChange = (e) => {
    const el = textareaRef.current;
    const initialHeight = 48; // px -> initial one‑line height
    const maxHeight = 160; // px -> max height before scrolling

    if (el) {
      el.style.height = `${initialHeight}px`; // reset to base
      const contentHeight = el.scrollHeight;

      const nextHeight = Math.min(
        Math.max(contentHeight, initialHeight),
        maxHeight
      );

      el.style.height = `${nextHeight}px`;
      el.style.overflowY = contentHeight > maxHeight ? "auto" : "hidden";
    }

    setInput(e.target.value);
  };

  const isDark = theme === "dark";

  return (
    <div
      className={`w-full pb-6 flex justify-center ${style || ""}`}
      style={{ position: "relative" }}
    >
      {/* hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        style={{ display: "none" }}
        accept="image/*,.pdf,.doc,.docx,.txt" // includes JPG, PNG, PDF, DOCX, TXT
      />

      <div
        className={`
          w-full max-w-3xl
          rounded-3xl
          ${isDark ? "bg-[#27272a]" : "bg-white"}
          flex flex-col gap-2
          shadow-sm
          transition-all duration-300
          px-4 py-1
        `}
      >
        {/* file chip */}
        {attachedFile && (
          <div
            className={`
              flex items-center justify-between
              rounded-2xl px-3 py-2
              ${isDark ? "bg-[#27272a]" : "bg-white"}
            `}
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-red-500 flex items-center justify-center">
                <span className="text-white text-sm font-semibold">
                  {attachedFile.type === "application/pdf" ? "PDF" : "FILE"}
                </span>
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-sm font-medium ${
                    isDark ? "text-white" : "text-black"
                  }`}
                >
                  {attachedFile.name}
                </span>
                <span className="text-xs text-gray-400">
                  {attachedFile.type || "File"}
                </span>
              </div>
            </div>
            <button
              onClick={() => setAttachedFile(null)}
              className="w-6 h-6 rounded-full border border-gray-500 flex items-center justify-center text-xs text-gray-300 hover:bg-gray-600"
            >
              ✕
            </button>
          </div>
        )}

        {/* row: +  textarea  send */}
        <div className="w-full flex items-end gap-3">
          <button
            onClick={handlePlusClick}
            className={`
              py-3 px-2 rounded-full
              ${isDark ? "text-white" : "text-black"}
              transition-all duration-300
              shrink-0
            `}
            aria-label="Add file"
          >
            <FiPlus size={20} />
          </button>

          <textarea
            ref={textareaRef}
            rows={1}
            className={`
              flex-1 resize-none
              min-h-[48px]
              max-h-[160px]
              rounded-xl
              px-3 py-3
              bg-transparent
              border-none outline-none
              ${
                isDark
                  ? "text-white placeholder-gray-400"
                  : "text-black placeholder-gray-500"
              }
              text-base
            `}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything"
          />

          <button
            onClick={send}
            className={`mx-2 my-1.5
              flex items-center justify-center
              w-8 h-8 rounded-full bg-white
             text-black
             ${isDark ? "hover:text-[#27272a]" : ""}
              transition-all duration-300
              shrink-0
            `}
            aria-label="Send"
          >
            <FiArrowUp size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
