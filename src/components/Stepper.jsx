const STEPS = [
  { id: 1, label: "เลือกคณะกรรมการ" },
  { id: 2, label: "สถานะการเสนอราคา" },
  { id: 3, label: "เลือกผู้ชนะ" },
];

export default function Stepper({ activeStep = 1 }) {
  return (
    <div className="flex justify-center gap-10 py-6 text-gray-600">
      {STEPS.map((step) => {
        const isActive = step.id === activeStep;
        const isDone = step.id < activeStep;

        const circleClass = isActive
          ? "bg-blue-600 text-white"
          : isDone
          ? "bg-green-600 text-white"
          : "bg-gray-300 text-gray-700";

        const labelClass = isActive
          ? "text-blue-600 font-medium"
          : isDone
          ? "text-green-600"
          : "text-gray-500";

        return (
          <div
            key={step.id}
            className={`flex flex-col items-center ${
              isActive || isDone ? "opacity-100" : "opacity-40"
            }`}
            aria-current={isActive ? "step" : undefined}
          >
            {/* Circle */}
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${circleClass}`}
            >
              {step.id}
            </div>

            {/* Label */}
            <span className={`mt-2 ${labelClass}`}>
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
