import { Trophy } from "lucide-react";

function formatPrice(value) {
  if (value === null || value === undefined) return "-";
  if (typeof value === "number") return value.toLocaleString();
  const n = Number(String(value).replace(/,/g, ""));
  return isNaN(n) ? "-" : n.toLocaleString();
}

export default function WinnerInfoCard({
  winner,
  label = "ผู้ชนะการเสนอราคา",
  unit = "บาท",
}) {
  if (!winner) return null;

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 flex items-center gap-4">
      {/* Icon */}
      <div className="p-3 bg-yellow-100 rounded-xl shrink-0">
        <Trophy className="w-8 h-8 text-yellow-600" />
      </div>

      <div className="min-w-0">
        <p className="text-gray-600 text-sm">{label}</p>

        <h2 className="text-xl font-bold text-gray-900 truncate">
          {winner.name || "-"}
        </h2>

        <p className="text-gray-700 mt-1">
          ราคาที่ชนะ:{" "}
          <span className="font-semibold text-green-700">
            {formatPrice(winner.price)} {unit}
          </span>
        </p>
      </div>
    </div>
  );
}
