import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function CommitteeVerifyPage() {
  const navigate = useNavigate();
  const [committeeStatus, setCommitteeStatus] = useState({});

  useEffect(() => {
    const loadStatus = () => {
      const saved = JSON.parse(
        localStorage.getItem("committee_status") || "{}"
      );
      setCommitteeStatus(saved);
    };

    // โหลดครั้งแรก
    loadStatus();

    // ฟัง event จาก tab อื่น
    window.addEventListener("storage", loadStatus);

    // cleanup (สำคัญ)
    return () => {
      window.removeEventListener("storage", loadStatus);
    };
  }, []);

  const roles = [
    { key: "manager", label: "ผู้จัดการเจ้าของงาน", name: "นาย A" },
    { key: "unitManager", label: "ผู้จัดการต้นสังกัด", name: "นาย B" },
    { key: "engineer", label: "วิศวกร", name: "นาย C" },
    { key: "service", label: "บริการจ้างเหมา", name: "นาย D" },
    { key: "purchasing", label: "พัสดุ", name: "นาย E" },
  ];

  const renderStatus = (status) => {
    if (status === "approved") {
      return <span className="text-green-600 font-medium">✔ อนุมัติแล้ว</span>;
    }
    if (status === "rejected") {
      return <span className="text-red-600 font-medium">✖ ไม่อนุมัติ</span>;
    }
    return <span className="text-gray-500">⏳ รอยืนยัน</span>;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-6">
        <h2 className="text-xl font-semibold text-center mb-4">
          สถานะการยืนยันคณะกรรมการ
        </h2>

        <div className="space-y-3 max-h-[60vh] overflow-y-auto px-2">
          {roles.map((item) => (
            <div
              key={item.key}
              className="border rounded-xl p-4 shadow-sm flex justify-between items-center"
            >
              <div>
                <div className="font-semibold">{item.label}</div>
                <div className="text-gray-600 text-sm">{item.name}</div>
              </div>

              <div>{renderStatus(committeeStatus[item.key])}</div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <div onClick={() => navigate(-1)}>
            <Button type="back" />
          </div>
        </div>
      </div>
    </div>
  );
}
