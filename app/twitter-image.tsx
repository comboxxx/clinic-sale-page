import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "edge";

export const alt = `${site.name} — Premium Aesthetic Clinic`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(900px circle at 20% 10%, #E7F3EE 0%, transparent 55%), radial-gradient(700px circle at 80% 20%, #F4EFE6 0%, transparent 55%), #ffffff",
          color: "#0f172a",
          padding: 72,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            borderRadius: 36,
            border: "1px solid rgba(15,23,42,0.12)",
            background: "rgba(255,255,255,0.75)",
            boxShadow: "0 18px 48px rgba(15,23,42,0.12)",
            padding: 64,
          }}
        >
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              fontWeight: 700,
              color: "#2f6f5c",
            }}
          >
            PREMIUM • MEDICAL • PERSONALIZED
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.1,
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 28,
              lineHeight: 1.4,
              maxWidth: 900,
              color: "rgba(15,23,42,0.80)",
            }}
          >
            คลินิกความงามพรีเมียม (ข้อมูลสมมติ) • โบท็อกซ์ • ฟิลเลอร์ • เลเซอร์
          </div>
          <div style={{ marginTop: 30, display: "flex", gap: 14 }}>
            {["ประเมินก่อนทำ", "ข้อมูลชัดเจน", "เน้นความปลอดภัย"].map((t) => (
              <div
                key={t}
                style={{
                  fontSize: 20,
                  padding: "10px 14px",
                  borderRadius: 999,
                  background: "#E7F3EE",
                  border: "1px solid rgba(15,23,42,0.10)",
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size
  );
}
