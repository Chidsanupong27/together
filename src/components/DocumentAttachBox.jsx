import { FileUp, FileText } from "lucide-react";
import { useState } from "react";

export default function DocumentAttachBox() {
  const [file, setFile] = useState(null);

  const MAX_SIZE_MB = 10;

  function handleFileChange(e) {
    const selected = e.target.files?.[0];
    if (!selected) return;

    if (selected.size > MAX_SIZE_MB * 1024 * 1024) {
      alert(`ไฟล์ต้องมีขนาดไม่เกิน ${MAX_SIZE_MB} MB`);
      e.target.value = "";
      return;
    }

    setFile(selected);
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">
        เอกสารแนบเพิ่มเติม
      </h3>

      <label
        htmlFor="extra-document"
        className="
          flex items-center gap-3 p-4
          bg-blue-50 border border-blue-200
          rounded-xl cursor-pointer
          hover:bg-blue-100
          transition
          focus-within:ring-2 focus-within:ring-blue-400
        "
      >
        <FileUp className="w-6 h-6 text-blue-600" />
        <span className="text-gray-700 font-medium">
          เลือกไฟล์แนบ
        </span>

        <input
          id="extra-document"
          type="file"
          accept="application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />
      </label>

      {/* แสดงชื่อไฟล์ */}
      {file && (
        <div className="mt-3 flex items-center gap-2 text-sm text-gray-700">
          <FileText className="w-4 h-4 text-gray-500" />
          <span className="truncate">{file.name}</span>
        </div>
      )}

      <p className="text-xs text-gray-500 mt-2">
        รองรับไฟล์ PDF เท่านั้น / ขนาดไม่เกิน {MAX_SIZE_MB}MB
      </p>
    </div>
  );
}
