export default function Dropdown({
  label,
  icon,
  value = "",
  onChange,
  options = [],
  disabled = false,
  darkMode = false,
  id,
}) {
  const selectId = id || `dropdown-${label?.toString()?.replace(/\s+/g, "-")}`;

  return (
    <div className="mb-4">
      {/* Label */}
      <label
        htmlFor={selectId}
        className={`
          flex items-center gap-2 mb-1 text-sm font-medium
          ${darkMode ? "text-gray-200" : "text-gray-700"}
        `}
      >
        {icon}
        {label}
      </label>

      {/* Select */}
      <select
        id={selectId}
        disabled={disabled}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={`
          w-full p-2.5 rounded-xl border text-sm
          transition
          focus:outline-none focus:ring-2 focus:ring-blue-500

          ${
            darkMode
              ? "bg-gray-800 border-gray-600 text-gray-100"
              : "bg-gray-50 border-gray-300 text-gray-800"
          }

          ${
            disabled
              ? "opacity-60 cursor-not-allowed"
              : "hover:border-gray-400"
          }
        `}
      >
        <option value="" disabled>
          -- กรุณาเลือก --
        </option>

        {Array.isArray(options) &&
          options.map((opt, i) => (
            <option key={i} value={opt}>
              {opt}
            </option>
          ))}
      </select>
    </div>
  );
}
