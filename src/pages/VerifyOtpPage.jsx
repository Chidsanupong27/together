import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function VerifyOtpPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // ================= URL PARAMS =================
  const email = searchParams.get("email");
  const role = searchParams.get("role");

  // ================= STATE =================
  const [otp, setOtp] = useState("");
  const [timeLeft, setTimeLeft] = useState(300); // 5 นาที
  const [status, setStatus] = useState("idle"); // idle | success | error
  const [submitting, setSubmitting] = useState(false);

  // ================= GUARD =================
  useEffect(() => {
    if (!email || !role) {
      alert("ลิงก์ไม่ถูกต้อง หรือหมดอายุ");
      navigate("/committee");
    }
  }, [email, role, navigate]);

  // ================= COUNTDOWN =================
  useEffect(() => {
    if (timeLeft <= 0 || status === "success") return;

    const timer = setInterval(() => {
      setTimeLeft((t) => t - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, status]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  // ================= VERIFY =================
  const handleVerify = () => {
    if (submitting || timeLeft <= 0) return;

    if (otp.length !== 5) {
      setStatus("error");
      return;
    }

    setSubmitting(true);

    // mock OTP
    const isCorrect = otp === "12345";

    if (!isCorrect) {
      setStatus("error");
      setSubmitting(false);
      return;
    }

    // ====== save status ======
    const prev =
      JSON.parse(localStorage.getItem("committee_status")) || {};

    const updated = {
      ...prev,
      [role]: "approved",
    };

    localStorage.setItem(
      "committee_status",
      JSON.stringify(updated)
    );

    setStatus("success");

    setTimeout(() => {
      navigate("/status");
    }, 2000);
  };

  // ================= UI =================
  return (
    <div className="flex items-center justify-center px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-900">
          ยืนยันการเป็นคณะกรรมการ
        </h2>

        <p className="text-center text-gray-600 mt-2">
          โปรดกรอกรหัส OTP ที่ส่งไปยังอีเมลของคุณ
        </p>

        {/* Email / Role */}
        <div className="mt-6 bg-gray-100 p-4 rounded-lg text-gray-700 text-sm">
          <p>
            <strong>อีเมล:</strong> {email}
          </p>
          <p>
            <strong>หน้าที่:</strong> {role}
          </p>
        </div>

        {/* OTP */}
        <div className="mt-6">
          <label className="block text-gray-800 font-medium mb-2">
            รหัส OTP
          </label>
          <input
            type="text"
            inputMode="numeric"
            maxLength={5}
            value={otp}
            disabled={submitting || status === "success"}
            onChange={(e) =>
              setOtp(e.target.value.replace(/\D/g, ""))
            }
            className="
              w-full text-center border border-gray-300 rounded-xl
              px-4 py-3 text-2xl tracking-widest
              focus:outline-none focus:ring-2 focus:ring-blue-500
            "
            placeholder="• • • • •"
          />
        </div>

        {/* Countdown */}
        <p className="text-center text-gray-500 mt-3">
          เหลือเวลา {formatTime(timeLeft)} นาที
        </p>

        {/* Error */}
        {status === "error" && (
          <p className="text-center text-red-500 mt-3">
            รหัสไม่ถูกต้อง หรือหมดอายุ
          </p>
        )}

        {/* Success */}
        {status === "success" && (
          <p className="text-center text-green-600 font-semibold mt-3">
            ยืนยันสำเร็จ ✔ กำลังนำคุณกลับไปยังระบบ...
          </p>
        )}

        {/* Buttons */}
        <div className="mt-6 flex gap-3">
          <Button
            variant="back"
            onClick={() => navigate(-1)}
            disabled={submitting}
          />
          <Button
            variant="next"
            onClick={handleVerify}
            disabled={submitting || timeLeft <= 0}
          />
        </div>
      </div>
    </div>
  );
}
