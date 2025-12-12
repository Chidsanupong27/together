import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Stepper from "../components/Stepper";
import InfoBox from "../components/InfoBox";
import WinnerSelectCard from "../components/WinnerSelectCard";
import WarningBox from "../components/WarningBox";
import Button from "../components/Button";

// ================= MOCK DATA =================
const MEDIAN_PRICE = 20000;

const COMPANIES = [
  { id: 1, name: "บริษัท AAA จำกัด", price: 18500, status: "ส่งสำเร็จ" },
  { id: 2, name: "บริษัท BBB จำกัด", price: 19000, status: "ส่งสำเร็จ" },
  { id: 3, name: "บริษัท CCC จำกัด", price: 25000, status: "ส่งสำเร็จ" },
];

export default function WinnerSelectPage() {
  const navigate = useNavigate();

  // vendor ที่ราคาต่ำกว่าราคากลาง
  const validVendors = COMPANIES.filter(
    (c) => c.price < MEDIAN_PRICE
  );

  // auto select เมื่อมีแค่เจ้าเดียว
  const autoWinner =
    validVendors.length === 1 ? validVendors[0].id : null;

  const [selectedWinner, setSelectedWinner] = useState(autoWinner);
  const [reason, setReason] = useState("");
  const [showReasonPopup, setShowReasonPopup] = useState(false);

  // ================= HANDLERS =================
  const handleConfirmWinner = () => {
    const winner = COMPANIES.find(
      (c) => c.id === selectedWinner
    );

    if (!winner) return;

    // ต้องใส่เหตุผล ถ้ามีหลายเจ้า
    if (validVendors.length > 1 && reason.trim() === "") {
      setShowReasonPopup(true);
      return;
    }

    alert(`บันทึกผลสำเร็จ!
ผู้ชนะ: ${winner.name}
เหตุผล: ${reason || "ไม่ต้องระบุ"}`);

    navigate("/summary");
  };

  const handleSubmitReason = () => {
    if (reason.trim() === "") return;
    setShowReasonPopup(false);
    handleConfirmWinner();
  };

  const isWinnerValid =
    selectedWinner !== null &&
    validVendors.some((v) => v.id === selectedWinner);

  // ================= UI =================
  return (
    <div className="pb-20">
      <Stepper activeStep={3} />

      <h1 className="text-center text-3xl font-bold text-gray-900 mt-4">
        เลือกผู้ชนะการเสนอราคา
      </h1>
      <div className="w-24 h-1 bg-blue-600 mx-auto mt-2 mb-8 rounded-full" />

      <div className="max-w-4xl mx-auto">
        <InfoBox value={MEDIAN_PRICE.toLocaleString()} />
      </div>

      <div className="max-w-5xl mx-auto mt-8 grid gap-6">
        {COMPANIES.map((c) => (
          <WinnerSelectCard
            key={c.id}
            company={c}
            selected={selectedWinner}
            onSelect={() => setSelectedWinner(c.id)}
          />
        ))}
      </div>

      {/* ไม่มีผู้เสนอราคาต่ำกว่าราคากลาง */}
      {validVendors.length === 0 && (
        <WarningBox
          title="ไม่สามารถคัดเลือกผู้ชนะได้"
          message="ไม่มีบริษัทใดเสนอราคาต่ำกว่าราคากลาง ต้องประกวดใหม่หรือยกเลิก"
        />
      )}

      {/* Action Buttons */}
      <div className="max-w-5xl mx-auto flex justify-between mt-10">
        <Button
          variant="back"
          onClick={() => alert("ยกเลิกประกวด")}
        />

        <Button
          variant="back"
          onClick={() => alert("ประกวดใหม่")}
        />

        <Button
          variant="next"
          onClick={handleConfirmWinner}
          disabled={!isWinnerValid}
        />
      </div>

      {/* Reason Popup */}
      {showReasonPopup && (
        <div className="fixed inset-0 bg-white/10 backdrop-blur-md flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-md border border-gray-100">
            <h3 className="text-xl font-semibold mb-3 text-gray-900">
              กรุณาระบุเหตุผล
            </h3>

            <textarea
              className="
                w-full border border-gray-300 p-3 rounded-xl
                focus:ring-2 focus:ring-blue-500 focus:outline-none
              "
              rows={4}
              placeholder="โปรดอธิบายเหตุผลในการเลือกบริษัทนี้..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />

            <div className="flex justify-end gap-3 mt-5">
              <Button
                variant="back"
                onClick={() => {
                  setShowReasonPopup(false);
                  setReason("");
                }}
              />
              <Button
                variant="next"
                onClick={handleSubmitReason}
                disabled={reason.trim() === ""}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
