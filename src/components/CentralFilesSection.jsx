import { FolderDown } from "lucide-react";
import CentralFileCard from "./CentralFileCard";

export default function CentralFilesSection({ files = [] }) {
  if (!Array.isArray(files) || files.length === 0) {
    return (
      <div className="max-w-6xl mx-auto mt-12">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3 mb-4">
          <FolderDown className="w-7 h-7 text-blue-700" />
          ไฟล์กลางสำหรับประกอบการพิจารณา
        </h2>

        <p className="text-gray-500 text-sm">
          ยังไม่มีเอกสารกลางในขั้นตอนนี้
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto mt-12">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
          <FolderDown className="w-7 h-7 text-blue-700" />
          ไฟล์กลางสำหรับประกอบการพิจารณา
        </h2>

        <p className="text-gray-600 mt-2">
          เอกสารสำคัญที่เกี่ยวข้องกับการประกวดราคา
          (TOR / รายละเอียด / ราคากลาง)
        </p>
      </div>

      {/* Files */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {files.map((file, index) => (
          <CentralFileCard key={index} file={file} />
        ))}
      </div>
    </div>
  );
}
