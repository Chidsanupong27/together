import { useSearchParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import Button from "../components/Button";

export default function VendorRevisePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // ================= URL PARAMS =================
  const company = searchParams.get("company") || "ไม่ระบุบริษัท";
  const oldPrice = searchParams.get("oldPrice") || "-";

  // ================= STATE =================
  const [newPrice, setNewPrice] = useState("");
  const [status, setStatus] = useState("idle"); // idle | submitted
  const [submitting, setSubmitting] = useState(false);

  // ================= HANDLER =================
  const handleSubmit = () => {
    if (submitting) return;

    if (!newPrice || isNaN(Number(newPrice))) {
      alert("กรุณากรอกราคาใหม่ให้ถูกต้อง");
      return;
    }

    setSubmitting(true);
    setStatus("submitted");

    const revisePrices =
      JSON.parse(localStorage.getItem("revise_prices")) || {};

    revisePrices[company] = {
      oldPrice,
      newPrice,
      time: new Date().toISOString(),
    };

    localStorage.setItem("revise_prices", JSON.stringify(revisePrices));

    // mock delay เพื่อ UX
    setTimeout(() => {
      setSubmitting(false);
    }, 500);
  };

  // ================= UI =================
  return (
    <div className="flex justify-center items-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">
        <h2 className="text-2xl font-bold text-center text-gray-900">
          ปรับปรุงราคาเสนอใหม่
        </h2>

        <p className="text-center text-gray-600 mt-2">
          สำหรับบริษัท:{" "}
          <span className="font-semibold">{company}</span>
        </p>

        <div className="mt-6 bg-gray-100 p-4 rounded-lg">
          <p className="text-gray-700">
            ราคาเสนอเดิม:{" "}
            <span className="font-semibold text-blue-700">
              {oldPrice} บาท
            </span>
          </p>
        </div>

        <div className="mt-6">
          <label className="block text-gray-700 mb-1">
            เสนอราคาใหม่ <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            className="w-full border p-3 rounded-lg"
            placeholder="เช่น 18500"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            disabled={submitting}
          />
        </div>

        {status === "submitted" && (
          <p className="mt-4 text-green-600 text-center font-semibold">
            ส่งราคาใหม่สำเร็จ ✔
          </p>
        )}

        <div className="mt-6 flex gap-3">
          <Button
            variant="next"
            onClick={handleSubmit}
            disabled={submitting}
          />
        </div>
      </div>
    </div>
  );
}
