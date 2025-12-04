import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { FiChevronUp, FiChevronDown } from "react-icons/fi";

const Sidebar = ({ open, setOpen, historyVersion, onNewChat }) => {
  const { theme, setTheme, settings, setSettings } = useTheme();
  const [history, setHistory] = useState([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false); // NEW
  const isDark = theme === "dark";

  // Load history from localStorage on mount AND whenever historyVersion changes
  useEffect(() => {
    try {
      const raw = localStorage.getItem("aiHistory");
      if (!raw) {
        setHistory([]);
        return;
      }
      const parsed = JSON.parse(raw);
      setHistory(parsed);
    } catch (e) {
      console.error("Failed to parse aiHistory", e);
      setHistory([]);
    }
  }, [historyVersion]);

  const sidebarClasses = `
    transition-all duration-300 overflow-hidden border-r
    ${open ? "w-64" : "w-14"}
    ${isDark ? "bg-[#232323] border-gray-700" : "bg-white border-gray-300"}
    relative
    hidden md:block
  `;

  const mobileSidebarClasses = `
    fixed top-0 left-0 h-full z-40
    transition-transform duration-300
    ${open ? "translate-x-0" : "-translate-x-full"}
    w-3/4
    ${isDark ? "bg-[#232323] border-gray-700" : "bg-white border-gray-300"}
    md:hidden
    shadow-xl
  `;

  const getTitle = (entry) => {
    if (!entry.prompt) return "Untitled chat";
    const firstLine = entry.prompt.split("\n")[0];
    return firstLine.length > 30 ? firstLine.slice(0, 30) + "..." : firstLine;
  };

  const handleStreamToggle = () => {
    setSettings((prev) => ({
      ...prev,
      streamResponses: !prev.streamResponses,
    }));
  };

  const handleClearHistory = () => {
    localStorage.removeItem("aiHistory");
    localStorage.removeItem("chatFiles");
    setHistory([]);
  };

  const HistoryBlock = () => (
    <>
      <div className="flex items-center mb-2">
        <h3 className={isDark ? "text-gray-300" : "text-gray-600"}>History</h3>
        <button
          type="button"
          onClick={() => setIsHistoryOpen((v) => !v)}
          className={`
            p-1 mt-1 rounded flex items-center justify-center
            ${isDark ? "text-gray-300 hover:text-gray-400/60" : "text-gray-600 hover:text-black"}
          `}
          aria-label={isHistoryOpen ? "Collapse history" : "Expand history"}
        >
          {isHistoryOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
        </button>
      </div>

      {isHistoryOpen && (
        <ul
          className={`space-y-2 text-sm ${isDark ? "text-gray-300" : "text-gray-700"
            }`}
        >
          {history.length === 0 && (
            <li className="cursor-default text-xs text-gray-500">
              No history yet
            </li>
          )}

          {history.slice(0, 6).map((item) => (
            <li
              key={item.id}
              className="cursor-pointer hover:text-black dark:hover:text-white truncate"
              title={item.prompt}
            >
              {getTitle(item)}
            </li>
          ))}
        </ul>
      )}
    </>
  );

  const SettingsBlock = () => (
    <div className="mt-4">
      {/* Header with arrow */}
      <div className="flex items-center mb-1">
        <h3 className={isDark ? "text-gray-300" : "text-gray-600"}>Settings</h3>
        <button
          type="button"
          onClick={() => setIsSettingsOpen((v) => !v)}
          className={`
            p-1 mt-1 rounded flex
            ${isDark ? "text-gray-300 hover:text-gray-400/60" : "text-gray-600 hover:text-black"}
          `}
          aria-label={isSettingsOpen ? "Collapse settings" : "Expand settings"}
        >
          {isSettingsOpen ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
        </button>
      </div>

      {isSettingsOpen && (
        <div className="mt-3 space-y-4 text-xs">
          {/* Theme toggle */}
          <div className="flex items-center justify-between">
            <div>
              <p
                className={`text-xs font-medium ${isDark ? "text-gray-300" : "text-black"
                  }`}
              >
                Theme
              </p>
              <p className="text-[11px] text-gray-500">
                Light or dark appearance.
              </p>
            </div>
            <div className="flex items-center gap-1 text-[11px]">
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={`
                  px-2 py-1 rounded-full border
                  ${theme === "light"
                    ? "bg-gray-900 text-white border-gray-900"
                    : "bg-transparent text-gray-400 border-gray-500"
                  }
                `}
              >
                Light
              </button>
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={`
                  px-2 py-1 rounded-full border
                  ${theme === "dark"
                    ? "bg-white text-black border-white"
                    : "bg-transparent text-gray-400 border-gray-500"
                  }
                `}
              >
                Dark
              </button>
            </div>
          </div>

          {/* Stream responses toggle */}
          <div className="flex items-center justify-between">
            <div>
              <p
                className={`text-xs font-medium ${isDark ? "text-gray-300" : "text-black"
                  }`}
              >
                Stream responses
              </p>
              <p className="text-[11px] text-gray-500">
                Visual only toggle for now.
              </p>
            </div>
            <button
              type="button"
              onClick={handleStreamToggle}
              className={`
                relative inline-flex h-4 w-8 items-center rounded-full transition-colors
                ${settings?.streamResponses
                  ? "bg-emerald-500"
                  : isDark
                    ? "bg-zinc-700"
                    : "bg-gray-300"
                }
              `}
              aria-label="Toggle stream responses"
            >
              <span
                className={`
                  inline-block h-3 w-3 transform rounded-full bg-white shadow
                  transition-transform
                  ${settings?.streamResponses
                    ? "translate-x-4"
                    : "translate-x-0"
                  }
                `}
              />
            </button>
          </div>

          {/* Clear history */}
          <div className="flex items-center justify-between">
            <div>
              <p
                className={`text-xs font-medium ${isDark ? "text-gray-300" : "text-black"
                  }`}
              >
                Clear history
              </p>
              <p className="text-[11px] text-gray-500">
                Remove all saved chats and files.
              </p>
            </div>
            <button
              type="button"
              onClick={handleClearHistory}
              className={`
                px-2 py-1 rounded-full text-[11px] font-medium
                ${isDark
                  ? "bg-red-500/10 text-red-400 hover:bg-red-500/20"
                  : "bg-red-50 text-red-600 hover:bg-red-100"
                }
              `}
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile open button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className={`
            fixed top-8 left-6 z-50 p-1 rounded-md
            ${isDark ? "bg-[#232323] text-white" : "bg-white text-black"}
            transition-all duration-300 flex items-center justify-center
            md:hidden
          `}
          aria-label="Open sidebar"
        >
          <svg
            width={28}
            height={28}
            viewBox="0 0 28 28"
            fill="none"
            stroke={isDark ? "#c7c7c7" : "#333"}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="4" y="4" width="22" height="22" rx="5" />
            <line x1="12" y1="4" x2="12" y2="24" />
          </svg>
        </button>
      )}

      {/* Desktop Sidebar */}
      <div className={sidebarClasses}>
        <button
          onClick={() => setOpen(!open)}
          className={`
            absolute top-8 right-2 ml-4 z-10 p-1 rounded-md
            ${isDark ? "bg-[#232323] text-white" : "bg-white text-black"}
            transition-all duration-200 flex items-center justify-center
            md:block
          `}
          aria-label="Toggle sidebar"
        >
          <svg
            width={28}
            height={28}
            viewBox="0 0 28 28"
            fill="none"
            stroke={isDark ? "#c7c7c7" : "#333"}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="4" y="4" width="20" height="20" rx="5" />
            <line x1="12" y1="4" x2="12" y2="24" />
          </svg>
        </button>

        {open && (
          <div>
            <div className="p-4 flex justify-between items-center pt-10">
              <h2
                className={`font-semibold text-lg ${isDark ? "text-white" : "text-black"
                  }`}
              >
                ChatBot UI
              </h2>
            </div>
            <div className="p-4 pb-6 flex flex-col justify-between h-[calc(100vh-96px)]">
              <div>
                <button
                  className={`w-full rounded-md py-2 mb-4 font-medium
    ${isDark ? "bg-white text-black" : "bg-black text-white"}
  `}
                  onClick={onNewChat}
                >
                  + New Chat
                </button>


                <HistoryBlock />
              </div>

              {/* Settings at bottom of sidebar with arrow */}
              <SettingsBlock />
            </div>
          </div>
        )}
      </div>

      {/* Mobile Sidebar */}
      <div className={mobileSidebarClasses}>
        <button
          onClick={() => setOpen(false)}
          className={`
            absolute top-4 right-2 z-50 p-1 rounded-md
            ${isDark ? "bg-[#232323] text-white" : "bg-white text-black"}
            transition-all duration-200 flex items-center justify-center
            md:hidden
          `}
          aria-label="Close sidebar"
        >
          <svg
            width={28}
            height={28}
            viewBox="0 0 28 28"
            fill="none"
            stroke={isDark ? "#c7c7c7" : "#333"}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="8" y1="8" x2="20" y2="20" />
            <line x1="20" y1="8" x2="8" y2="20" />
          </svg>
        </button>

        <div>
          <div className="p-4 flex justify-between items-center pt-10">
            <h2
              className={`font-semibold text-lg ${isDark ? "text-white" : "text-black"
                }`}
            >
              ChatBot UI
            </h2>
          </div>
          <div className="p-4 pb-6 flex flex-col justify-between h-[calc(100vh-64px)]">
            <div>
              <button
                className={`w-full rounded-md py-2 mb-4 font-medium
                  ${isDark ? "bg-white text-black" : "bg-black text-white"}
                `}
              >
                + New Chat
              </button>

              <HistoryBlock />
            </div>

            <SettingsBlock />
          </div>
        </div>
      </div>

      {/* Backdrop overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
          aria-label="Sidebar background overlay"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
