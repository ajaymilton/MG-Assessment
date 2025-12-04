import { useTheme } from "../context/ThemeContext";
import {
  FiThumbsUp,
  FiThumbsDown,
  FiCopy,
  FiShare2,
  FiRepeat,
  FiMoreHorizontal
} from "react-icons/fi";

const MessageBubble = ({ message }) => {
  const { theme } = useTheme();
  const isUser = message.role === "user";

  // optional timestamp support (ChatPage already passes timestamp)
  const time = message.timestamp
    ? new Date(message.timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  return (
    <div
      className={`
        flex
        ${isUser ? "justify-end" : "justify-start"}
        w-full
      `}
    >
      <div
        className={`
          max-w-2xl md:mx-72 my-2
          px-4 py-2
          rounded-xl
          transition-opacity duration-200
          ${
            isUser
              ? theme === "dark"
                ? "bg-[#27272a] text-white"
                : "bg-white text-black shadow-sm"
              : theme === "dark"
              ? "bg-[#232323] text-white"
              : "bg-white text-black"
          }
        `}
        style={{
          alignSelf: isUser ? "flex-end" : "flex-start",
        }}
      >
        {/* text with preserved newlines and safe wrapping */}
        <div className="whitespace-pre-line break-words text-sm leading-relaxed">
          {message.text}
        </div>

        {/* timestamp + role label (small, non-intrusive) */}
        {time && (
          <div className="mt-1 text-[11px] text-gray-500 flex gap-2 items-center">
            <span>{isUser ? "You" : "AI"}</span>
            <span>•</span>
            <span>{time}</span>
          </div>
        )}

        {/* Icon row for assistant bubbles only */}
        {!isUser && (
          <div className="flex gap-4 mt-4">
            <button className="hover:text-blue-500 transition" title="Copy">
              <FiCopy size={18} />
            </button>
            <button className="hover:text-green-500 transition" title="Like">
              <FiThumbsUp size={18} />
            </button>
            <button className="hover:text-red-400 transition" title="Dislike">
              <FiThumbsDown size={18} />
            </button>
            <button className="hover:text-blue-500 transition" title="Share">
              <FiShare2 size={18} />
            </button>
            <button
              className="hover:text-yellow-500 transition"
              title="Regenerate"
            >
              <FiRepeat size={18} />
            </button>
            <button className="hover:text-gray-400 transition" title="More">
              <FiMoreHorizontal size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;
