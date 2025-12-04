import { useTheme } from "../context/ThemeContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const VisualizationPanel = ({ summary, sentiment, keywords, chartData }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className={`
        w-full max-w-3xl mx-auto mt-6
        rounded-2xl
        ${isDark ? "bg-[#18181b]" : "bg-white"}
        shadow-sm border
        ${isDark ? "border-zinc-800" : "border-gray-200"}
        px-4 py-4
        transition-colors duration-300
      `}
    >
      {/* Header with sentiment pill */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 className={`text-sm font-semibold ${isDark ? "text-white" : "text-black"}`}>
          Insights from the latest response
        </h2>
        <span
          className={`text-xs px-2 py-1 rounded-full ${
            sentiment === "positive"
              ? "bg-emerald-500/10 text-emerald-400"
              : sentiment === "negative"
              ? "bg-rose-500/10 text-rose-400"
              : "bg-slate-500/10 text-slate-300"
          }`}
        >
          Sentiment: {sentiment}
        </span>
      </div>

      {/* Keywords */}
      {keywords && keywords.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {keywords.map((k) => (
            <span
              key={k}
              className={`
                text-xs px-2 py-1 rounded-full
                ${isDark ? "bg-[#27272a] text-gray-200" : "bg-gray-100 text-gray-700"}
              `}
            >
              {k}
            </span>
          ))}
        </div>
      )}

      {/* Summary */}
      {summary && (
        <p
          className={`
            text-sm mb-3
            ${isDark ? "text-gray-300" : "text-gray-600"}
          `}
        >
          {summary}
        </p>
      )}

      {/* Line chart */}
      {chartData && chartData.length > 0 && (
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis
                dataKey="step"
                tick={{ fontSize: 11, fill: isDark ? "#9ca3af" : "#4b5563" }}
                axisLine={{ stroke: isDark ? "#374151" : "#e5e7eb" }}
              />
              <YAxis
                tick={{ fontSize: 11, fill: isDark ? "#9ca3af" : "#4b5563" }}
                axisLine={{ stroke: isDark ? "#374151" : "#e5e7eb" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? "#18181b" : "#ffffff",
                  borderColor: isDark ? "#374151" : "#e5e7eb",
                  fontSize: 12,
                }}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke={isDark ? "#a855f7" : "#6366f1"}
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default VisualizationPanel;
