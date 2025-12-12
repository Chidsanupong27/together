import { ClipboardCheck } from "lucide-react";

import Stepper from "../components/Stepper";
import InfoBox from "../components/InfoBox";
import WinnerInfoCard from "../components/WinnerInfoCard";
import WorkDurationForm from "../components/WorkDurationForm";
import DocumentAttachBox from "../components/DocumentAttachBox";
import SubmitSummaryBar from "../components/SubmitSummaryBar";

// ================= MOCK DATA =================
const WINNER = {
  name: "บริษัท AAA จำกัด",
  price: 22500,
};

const MEDIAN_PRICE = 22014.72;

export default function SummaryPage() {
  return (
    <div className="pb-20">
      <Stepper activeStep={3} />

      {/* ========== Title Section ========== */}
      <div className="flex justify-center mt-4">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-3">
            <ClipboardCheck className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">
              สรุปผลการพิจารณา
            </h1>
          </div>

          <div className="w-44 h-1.5 bg-indigo-500 rounded-full mt-2" />
        </div>
      </div>
      {/* ================================== */}

      <div className="max-w-4xl mx-auto mt-6 space-y-6">
        <WinnerInfoCard winner={WINNER} />

        <InfoBox value={MEDIAN_PRICE.toLocaleString()} />

        <WorkDurationForm />

        <DocumentAttachBox />
      </div>

      <SubmitSummaryBar />
    </div>
  );
}
