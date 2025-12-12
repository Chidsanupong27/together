import Button from "./Button";

export default function SubmitSummaryBar({
  onBack,
  onSubmit,
  submitting = false,
}) {
  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t py-4 shadow-sm">
      <div className="max-w-4xl mx-auto flex justify-between px-4">
        {/* Back */}
        <Button
          variant="back"
          onClick={onBack}
          disabled={submitting}
        />

        {/* Submit */}
        <Button
          variant="next"
          onClick={onSubmit}
          disabled={submitting}
        />
      </div>
    </div>
  );
}
