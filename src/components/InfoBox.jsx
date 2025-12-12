import { Info } from "lucide-react";

function formatValue(value) {
  if (value === null || value === undefined) return "-";
  if (typeof value === "number") {
    return value.toLocaleString();
  }
  return value;
}

// Component แสดงข้อมูลสำคัญ (เช่น ราคากลาง)
export default function InfoBox({
  label = "ราคากลาง",
  value,
  unit = "บาท",
  description = "* ข้อมูลนี้สำหรับใช้ประกอบการพิจารณาเปิดซอง",
}) {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
      {/* Icon */}
      <div className="bg-blue-100 text-blue-700 w-10 h-10 flex items-center justify-center rounded-full shrink-0">
        <Info size={22} />
      </div>

      <div className="min-w-0">
        <p className="text-blue-900 font-semibold text-lg">
          {label}: {formatValue(value)} {unit}
        </p>

        {description && (
          <p className="text-xs text-blue-600 mt-1">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
