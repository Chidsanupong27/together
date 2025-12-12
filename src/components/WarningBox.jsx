import { AlertTriangle, Info, CheckCircle, XCircle } from "lucide-react";

const VARIANT_UI = {
  warning: {
    icon: AlertTriangle,
    bg: "bg-yellow-100",
    border: "border-yellow-300",
    title: "text-yellow-800",
    text: "text-yellow-700",
  },
  error: {
    icon: XCircle,
    bg: "bg-red-100",
    border: "border-red-300",
    title: "text-red-800",
    text: "text-red-700",
  },
  info: {
    icon: Info,
    bg: "bg-blue-100",
    border: "border-blue-300",
    title: "text-blue-800",
    text: "text-blue-700",
  },
  success: {
    icon: CheckCircle,
    bg: "bg-green-100",
    border: "border-green-300",
    title: "text-green-800",
    text: "text-green-700",
  },
};

export default function WarningBox({
  title = "แจ้งเตือน",
  message = "",
  variant = "warning", // warning | error | info | success
}) {
  const ui = VARIANT_UI[variant] || VARIANT_UI.warning;
  const Icon = ui.icon;

  return (
    <div
      className={`
        max-w-4xl mx-auto mt-8
        ${ui.bg} ${ui.border}
        border rounded-2xl p-5
        flex gap-3
        shadow-sm
      `}
    >
      <Icon className={`w-6 h-6 ${ui.title} shrink-0`} />

      <div className="min-w-0">
        <h3 className={`font-bold ${ui.title}`}>
          {title}
        </h3>
        {message && (
          <p className={`${ui.text} mt-1`}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
