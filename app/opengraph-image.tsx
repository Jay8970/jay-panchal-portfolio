import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background:
            "radial-gradient(circle at top left, rgba(45,212,191,0.22), transparent 28%), linear-gradient(135deg, #060816 0%, #0f172a 52%, #042f2e 100%)",
          color: "#f8fafc",
          fontFamily: "Arial, sans-serif"
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 28,
            borderRadius: 32,
            border: "1px solid rgba(255,255,255,0.12)",
            background: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))"
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            width: "100%",
            padding: "58px 62px",
            gap: 40,
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 650 }}>
            <div
              style={{
                display: "flex",
                padding: "10px 16px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.05)",
                fontSize: 22,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: "#7dd3fc",
                alignSelf: "flex-start"
              }}
            >
              Jay Panchal
            </div>
            <div
              style={{
                marginTop: 26,
                fontSize: 74,
                lineHeight: 1.02,
                fontWeight: 800,
                letterSpacing: -2
              }}
            >
              Front-end polish backed by full-stack execution.
            </div>
            <div
              style={{
                marginTop: 26,
                display: "flex",
                fontSize: 26,
                lineHeight: 1.4,
                color: "rgba(226,232,240,0.9)",
                maxWidth: 620
              }}
            >
              Modern, responsive, recruiter-friendly products built with clean UI, practical systems, and strong visual hierarchy.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              width: 300,
              height: 420,
              borderRadius: 36,
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.14)",
              background:
                "radial-gradient(circle at top, rgba(45,212,191,0.3), transparent 28%), linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04))",
              boxShadow: "0 32px 80px rgba(0,0,0,0.35)",
              alignItems: "center",
              justifyContent: "center",
              position: "relative"
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 18,
                borderRadius: 28,
                border: "1px solid rgba(255,255,255,0.1)",
                background: "linear-gradient(180deg, rgba(15,23,42,0.88), rgba(6,8,22,0.96))"
              }}
            />
            <div
              style={{
                position: "relative",
                display: "flex",
                width: 170,
                height: 170,
                borderRadius: 999,
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #2dd4bf 0%, #38bdf8 100%)",
                color: "#020617",
                fontSize: 76,
                fontWeight: 800,
                letterSpacing: -3
              }}
            >
              JP
            </div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
