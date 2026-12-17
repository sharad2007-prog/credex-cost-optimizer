import type { Metadata } from "next";
import { Suspense } from "react";
import ReportContent from "./report-content";

type ReportPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: ReportPageProps): Promise<Metadata> {
  const { id } = await params;
  const title = `TokenWise AI Cost Report · ${id}`;
  const description =
    "A shareable TokenWise report showing estimated AI API costs, optimization assumptions, and potential monthly savings.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      images: [
        {
          url: `/report/${encodeURIComponent(id)}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: "TokenWise AI Cost Optimization Report",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/report/${encodeURIComponent(id)}/opengraph-image`],
    },
  };
}

export default function ReportPage() {
  return (
    <Suspense fallback={<div className="text-white p-10">Loading report...</div>}>
      <ReportContent />
    </Suspense>
  );
}
