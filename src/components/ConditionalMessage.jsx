export default function ConditionalMessage({
  show,
  message = "",
  variant = "error", // error | warning | info | success
}) {
  if (!show) return null;

  const variantClass = {
    error: "text-red-700 bg-red-100 border-red-300",
    warning: "text-yellow-700 bg-yellow-100 border-yellow-300",
    info: "text-blue-700 bg-blue-100 border-blue-300",
    success: "text-green-700 bg-green-100 border-green-300",
  };

  return (
    <div
      className={`
        mt-4 p-3 rounded-xl border shadow-sm
        ${variantClass[variant] || variantClass.error}
      `}
    >
      {message || "เกิดข้อผิดพลาด"}
    </div>
  );
}
