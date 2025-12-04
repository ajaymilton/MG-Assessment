import { useTheme } from "../context/ThemeContext";
import { FiMoon, FiSun } from "react-icons/fi";

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className={`
        px-3 py-2 rounded-md border
        transition-all duration-300 ease-in-out
        flex items-center justify-center
        ${theme === "dark" ? "bg-[#27272a] text-white border-gray-500" : "bg-white text-yellow-500 border-gray-300"}
      `}
      title="Toggle theme"
    >
      {theme === "light" ? (
        <FiMoon size={22} className="text-[#212123]" />
      ) : (
        <FiSun size={22} className="text-white" />
      )}
    </button>
  );
};

export default ThemeToggle;
