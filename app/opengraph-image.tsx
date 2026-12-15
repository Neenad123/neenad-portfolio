import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const alt = "Neenad Zulkanthiwar — performance marketing portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const serifDir = path.join(
    process.cwd(),
    "node_modules/@fontsource/instrument-serif/files"
  );
  const serif = fs.readFileSync(path.join(serifDir, "instrument-serif-latin-400-normal.woff"));
  const serifItalic = fs.readFileSync(
    path.join(serifDir, "instrument-serif-latin-400-italic.woff")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0b0d",
          color: "#f2efe7",
          padding: "56px 64px 52px",
          position: "relative",
        }}
      >
        {/* lime marker */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 180,
            height: 8,
            background: "#d7f94b",
          }}
        />
        {/* faint rule grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(90deg, rgba(242,239,231,0.06) 1px, transparent 1px)",
            backgroundSize: "150px 100%",
          }}
        />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 56,
                height: 56,
                background: "#d7f94b",
                color: "#0a0b0d",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "Instrument Serif",
                fontSize: 30,
                paddingBottom: 4,
              }}
            >
              NZ
            </div>
            <div
              style={{
                fontFamily: "Instrument Serif",
                fontSize: 30,
                lineHeight: 1,
              }}
            >
              Neenad Zulkanthiwar
            </div>
          </div>
          <div
            style={{
              fontFamily: "Instrument Serif",
              fontSize: 22,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "rgba(242,239,231,0.6)",
            }}
          >
            Portfolio — 2026
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 1020 }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Instrument Serif",
              fontSize: 104,
              lineHeight: 0.95,
              letterSpacing: -2,
            }}
          >
            Turning marketing into
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontFamily: "Instrument Serif",
              fontSize: 104,
              lineHeight: 0.95,
              letterSpacing: -2,
            }}
          >
            <span style={{ fontStyle: "italic", color: "#d7f94b" }}>measurable</span>
            <span style={{ marginLeft: 20 }}>growth.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(242,239,231,0.18)",
            paddingTop: 22,
            fontFamily: "Instrument Serif",
            fontSize: 26,
            color: "rgba(242,239,231,0.82)",
          }}
        >
          <div style={{ display: "flex", gap: 34 }}>
            <span>INR 33.3L+ verified ad spend</span>
            <span style={{ color: "#d7f94b" }}>·</span>
            <span>110M+ impressions</span>
            <span style={{ color: "#d7f94b" }}>·</span>
            <span>7 case files</span>
          </div>
          <div style={{ color: "#d7f94b" }}>Performance marketing</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Serif", data: serif, style: "normal", weight: 400 },
        { name: "Instrument Serif", data: serifItalic, style: "italic", weight: 400 },
      ],
    }
  );
}
