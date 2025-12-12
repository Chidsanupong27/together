import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { sendVerifyEmail } from "../utils/sendEmail";

import Header from "../components/Header";
import Stepper from "../components/Stepper";
import CommitteeSelector from "../components/CommitteeSelector";
import WorkModeBadge from "../components/WorkModeBadge.jsx";
import ValidationAlert from "../components/ValidationAlert";
import CommitteeInfoBox from "../components/CommitteeInfoBox";
import Button from "../components/Button";
import getCommitteeConfig from "../components/CommitteeConfig.js";

export default function CommitteePage() {
  const navigate = useNavigate();

  // 🎯 Mock Backend
  const backendData = {
    mode: "urgent",
    amount: 222,
  };

  const config = getCommitteeConfig(backendData);

  const [selected, setSelected] = useState({
    manager: "นาย A เจ้าของงาน",
  });

  const [touchedSubmit, setTouchedSubmit] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const committeeEmails = {
    manager: {
      role: "ผู้จัดการเจ้าของงาน",
      name: "นาย A",
      email: "a@gmail.com",
    },
    unitManager: {
      role: "ผู้จัดการต้นสังกัด",
      name: "นาย B",
      email: "b@gmail.com",
    },
    engineer: {
      role: "วิศวกร",
      name: "นาย C",
      email: "c@gmail.com",
    },
    service: {
      role: "บริการจ้างเหมา",
      name: "นาย D",
      email: "d@gmail.com",
    },
    purchasing: {
      role: "พัสดุ",
      name: "นาย E",
      email: "e@gmail.com",
    },
  };

  function generateOTP() {
    return Math.floor(10000 + Math.random() * 90000).toString();
  }

  const handleUpdate = (key, value) => {
    setSelected((prev) => ({ ...prev, [key]: value }));
  };

  // -------------------------
  // ✅ Validation Logic
  // -------------------------
  const requiredFields = config.roles
    .filter((role) => role.required)
    .map((role) => role.key);

  const missing = requiredFields.filter((key) => !selected[key]);
  const hasError = missing.length > 0;

  // -------------------------
  // ✅ Submit
  // -------------------------
  const handleSubmit = async () => {
    setTouchedSubmit(true);
    if (hasError || submitting) return;

    setSubmitting(true);
    const otp = generateOTP();

    try {
      for (const roleKey of Object.keys(committeeEmails)) {
        const person = committeeEmails[roleKey];

        await sendVerifyEmail({
          toEmail: person.email,
          toName: person.name,
          otp,
          role: person.role || roleKey,
        });
      }

      alert("ส่งอีเมลยืนยันให้กรรมการทุกคนแล้ว!");
      navigate("/committee/verify");
    } catch (err) {
      console.error("ส่งเมลไม่สำเร็จ", err);
      alert("เกิดข้อผิดพลาดในการส่งอีเมล!");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Stepper activeStep={1} />
      <Header />

      <WorkModeBadge mode={config.mode} amount={config.amount} />
      <CommitteeInfoBox />
      <ValidationAlert show={touchedSubmit && hasError} />

      <CommitteeSelector
        config={config}
        selected={selected}
        onChange={handleUpdate}
      />

      {/* ปุ่มควบคุม */}
      <div className="max-w-6xl mx-auto flex justify-between px-4 mt-10 mb-20">
        {/* 🔙 Back */}
        <Button variant="back" onClick={() => navigate(-1)} />

        {/* 🟢 Confirm */}
        <Button
          variant="next"
          onClick={handleSubmit}
          disabled={submitting}
        />
      </div>
    </div>
  );
}
