import { ImageResponse } from "next/og";

export const alt = "TokenWise AI Cost Optimization Report";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "#080D12",
          color: "#FFFFFF",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              background: "#34D399",
            }}
          />
          <div style={{ color: "#34D399", fontSize: 34, fontWeight: 700 }}>
            TokenWise
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div style={{ fontSize: 62, fontWeight: 700, lineHeight: 1.1 }}>
            AI Cost Optimization Report
          </div>
          <div style={{ fontSize: 30, color: "#A7B0BA" }}>
            Cost breakdown · Optimization estimates · Model insights
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#8A969F", fontSize: 22 }}>
          <span>Shareable workload analysis</span>
          <span>Report {id}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
