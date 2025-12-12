export default function WorkModeBadge({
  mode = "normal",
  amount = 0,
}) {
  const isHighValue = amount >= 200000;

  const MODE_CONFIG = {
    urgent: {
      text: "งานเร่งด่วน",
      color: "bg-orange-100 text-orange-700 border-orange-200",
    },
    normal: {
      text: "งานปกติ",
      color: "bg-blue-100 text-blue-700 border-blue-200",
    },
  };

  const modeConfig = MODE_CONFIG[mode] ?? MODE_CONFIG.normal;

  return (
    <div className="max-w-6xl mx-auto mt-2 mb-3 flex items-center gap-2">
      {/* ป้ายโหมดงาน */}
      <span
        className={`
          px-3 py-1 rounded-full text-xs font-medium border
          ${modeConfig.color}
        `}
      >
        {modeConfig.text}
      </span>

      {/* ป้ายมูลค่าสูง */}
      {isHighValue && (
        <span
          className="
            px-3 py-1 rounded-full text-xs font-medium border
            bg-red-50 text-red-700 border-red-200
          "
        >
          มูลค่าสูง
        </span>
      )}
    </div>
  );
}
