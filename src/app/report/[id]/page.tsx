
import { Suspense } from "react";
import ReportContent from "./report-content";

export default function ReportPage() {
  return (
    <Suspense fallback={<div className="text-white p-10">Loading report...</div>}>
      <ReportContent />
    </Suspense>
  );
}
