import { FileText, Download, Eye } from "lucide-react";

export default function CentralFileCard({ file }) {
  if (!file) return null;

  const {
    title = "เอกสาร",
    filename = "-",
    url = "#",
    color = "#0B3C8A",
    bg = "#f6f8fa",
  } = file;

  return (
    <div
      className="
        p-6 rounded-2xl
        border border-gray-200
        bg-white
        shadow-sm
        hover:shadow-md
        transition-all
      "
    >
      {/* Header */}
      <div className="flex items-center gap-4">
        {/* Icon */}
        <div
          className="w-12 h-12 flex items-center justify-center rounded-xl"
          style={{ backgroundColor: bg, color }}
        >
          <FileText className="w-6 h-6" />
        </div>

        <div className="min-w-0">
          <h3 className="text-lg font-semibold text-gray-800 truncate">
            {title}
          </h3>
          <p className="text-sm text-gray-500 truncate">
            {filename}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 flex gap-3">
        {/* View */}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex items-center gap-2
            px-4 py-2
            text-sm font-medium
            text-white
            bg-blue-600
            rounded-xl
            hover:bg-blue-700
            transition
          "
        >
          <Eye className="w-4 h-4" />
          ดูไฟล์
        </a>

        {/* Download */}
        <a
          href={url}
          download
          className="
            inline-flex items-center gap-2
            px-4 py-2
            text-sm font-medium
            text-blue-700
            bg-blue-50
            rounded-xl
            hover:bg-blue-100
            transition
          "
        >
          <Download className="w-4 h-4" />
          ดาวน์โหลด
        </a>
      </div>
    </div>
  );
}
