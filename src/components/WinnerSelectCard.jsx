import { Building2, Check } from "lucide-react";

function formatPrice(value) {
  if (value === null || value === undefined) return "-";
  if (typeof value === "number") return value.toLocaleString();
  const n = Number(String(value).replace(/,/g, ""));
  return isNaN(n) ? "-" : n.toLocaleString();
}

// ⭐ การ์ดสำหรับเลือก "ผู้ชนะ"
export default function WinnerSelectCard({
  company,
  selected,
  onSelect,
}) {
  if (!company) return null;

  // ❌ ถ้าสถานะไม่ใช่ "ส่งสำเร็จ" → disable
  const isDisabled = company.status !== "ส่งสำเร็จ";

  // ✔ ตรวจว่าบริษัทนี้ถูกเลือกหรือไม่
  const isSelected = selected === company.id;

  return (
    <div
      role="button"
      tabIndex={isDisabled ? -1 : 0}
      aria-disabled={isDisabled}
      onClick={() => !isDisabled && onSelect?.()}
      onKeyDown={(e) => {
        if (!isDisabled && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onSelect?.();
        }
      }}
      className={`
        bg-white rounded-2xl border p-6 shadow-sm transition relative
        ${isSelected ? "border-blue-600 ring-2 ring-blue-300" : "border-gray-200"}
        ${isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer hover:shadow-md"}
        focus:outline-none focus:ring-2 focus:ring-blue-300
      `}
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-3 bg-blue-50 rounded-xl shrink-0">
          <Building2 className="w-6 h-6 text-blue-600" />
        </div>

        <div className="min-w-0">
          <h2 className="text-xl font-bold text-gray-900 truncate">
            {company.name || "-"}
          </h2>
          <p className="text-gray-600">
            ราคาเสนอ: {formatPrice(company.price)} บาท
          </p>
        </div>
      </div>

      {/* Selected Badge */}
      {isSelected && (
        <div className="absolute top-4 right-4 bg-green-500 text-white p-2 rounded-full">
          <Check className="w-5 h-5" />
        </div>
      )}
    </div>
  );
}
