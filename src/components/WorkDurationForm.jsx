import { useState } from "react";
import { differenceInCalendarDays, isAfter } from "date-fns";

export default function WorkDurationForm({
  value,
  onChange,
}) {
  // รองรับทั้ง controlled / uncontrolled
  const [startDate, setStartDate] = useState(value?.startDate || "");
  const [endDate, setEndDate] = useState(value?.endDate || "");
  const [error, setError] = useState("");

  const emitChange = (next) => {
    onChange?.(next);
  };

  const handleStartChange = (v) => {
    setStartDate(v);
    emitChange({ startDate: v, endDate });
  };

  const handleEndChange = (v) => {
    setEndDate(v);
    emitChange({ startDate, endDate: v });
  };

  // simple validation
  const validate = () => {
    if (!startDate || !endDate) {
      setError("กรุณาระบุวันที่เริ่มและสิ้นสุดงาน");
      return;
    }
    if (isAfter(new Date(startDate), new Date(endDate))) {
      setError("วันที่สิ้นสุดต้องมากกว่าวันที่เริ่มงาน");
      return;
    }
    setError("");
  };

  const duration =
    startDate && endDate
      ? differenceInCalendarDays(
          new Date(endDate),
          new Date(startDate)
        ) + 1
      : null;

  return (
    <div className="bg-white border border-green-300 rounded-2xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-700 mb-3">
        ระยะเวลาดำเนินการ
      </h3>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm text-gray-700">
            วันที่เริ่มงาน <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            className="mt-1 w-full p-3 border rounded-lg"
            value={startDate}
            onChange={(e) => handleStartChange(e.target.value)}
            onBlur={validate}
          />
        </div>

        <div>
          <label className="text-sm text-gray-700">
            วันที่สิ้นสุดงาน <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            className="mt-1 w-full p-3 border rounded-lg"
            value={endDate}
            onChange={(e) => handleEndChange(e.target.value)}
            onBlur={validate}
          />
        </div>
      </div>

      {duration !== null && !error && (
        <p className="text-sm text-green-700 mt-3">
          ระยะเวลาดำเนินการทั้งหมด: <strong>{duration}</strong> วัน
        </p>
      )}

      {error && (
        <p className="text-sm text-red-600 mt-3">
          {error}
        </p>
      )}

      <p className="text-xs text-gray-500 mt-2">
        * เวลาสิ้นสุดงานถูกกำหนดเป็น 23:59 อัตโนมัติ
      </p>
    </div>
  );
}
