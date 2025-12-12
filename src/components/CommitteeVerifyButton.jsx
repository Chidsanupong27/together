import { CheckCircle } from "lucide-react";

export default function CommitteeVerifyButton({
  onOpen,
  disabled = false,
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={disabled}
      className={`
        px-5 py-2.5
        rounded-xl
        flex items-center gap-2
        font-semibold
        transition-all duration-200
        border

        ${
          disabled
            ? "bg-gray-300 text-gray-500 cursor-not-allowed border-gray-300"
            : `
              bg-gradient-to-r from-blue-600 to-blue-700
              text-white
              border-blue-500/30
              shadow-md hover:shadow-lg
              hover:from-blue-700 hover:to-blue-800
            `
        }
      `}
    >
      <CheckCircle className="w-5 h-5 opacity-90" />
      ตรวจสอบสถานะการยืนยัน
    </button>
  );
}
