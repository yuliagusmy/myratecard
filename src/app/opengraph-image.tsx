import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "MyRateCard - Rate Card & Media Kit Gratis untuk KOL Indonesia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#F8F7F4",
          color: "#141413",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                width: "22px",
                height: "22px",
                borderRadius: "6px",
                backgroundColor: "#0F5132",
                display: "flex",
              }}
            />
            <span
              style={{
                fontSize: "24px",
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              myratecard.web.id
            </span>
          </div>

          <div
            style={{
              backgroundColor: "#EAF3EE",
              color: "#0F5132",
              border: "2px solid #BFD7C9",
              borderRadius: "999px",
              padding: "8px 20px",
              fontSize: "18px",
              fontWeight: 700,
              display: "flex",
            }}
          >
            GRATIS UNTUK KREATOR & KOL
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "44px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              maxWidth: "690px",
            }}
          >
            <div
              style={{
                fontSize: "54px",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                display: "flex",
              }}
            >
              Satu Link Rate Card Rapi untuk Setiap Tawaran Brand
            </div>

            <div
              style={{
                fontSize: "24px",
                color: "#4A4A46",
                lineHeight: 1.4,
                display: "flex",
              }}
            >
              Buat media kit, kalkulator estimasi paket, tombol pesan WhatsApp, dan PDF A4 dalam hitungan menit.
            </div>
          </div>

          <div
            style={{
              width: "330px",
              backgroundColor: "#FFFFFF",
              border: "2px solid #141413",
              borderRadius: "24px",
              padding: "26px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              boxShadow: "8px 8px 0px #141413",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #DCD8CF",
                paddingBottom: "12px",
              }}
            >
              <span style={{ fontSize: "15px", fontWeight: 700, color: "#0F5132" }}>
                MEDIA KIT 2026
              </span>
              <span style={{ fontSize: "14px", color: "#4A4A46" }}>@namamu</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div
                style={{
                  backgroundColor: "#F2EFE9",
                  borderRadius: "12px",
                  padding: "12px 14px",
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "16px",
                  fontWeight: 700,
                }}
              >
                <span>IG Reels Collab</span>
                <span>Rp450rb</span>
              </div>
              <div
                style={{
                  backgroundColor: "#EAF3EE",
                  border: "2px solid #0F5132",
                  borderRadius: "12px",
                  padding: "12px 14px",
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "16px",
                  fontWeight: 800,
                  color: "#0F5132",
                }}
              >
                <span>Paket Lengkap</span>
                <span>Rp600rb</span>
              </div>
            </div>
            <div
              style={{
                backgroundColor: "#0F5132",
                color: "#FFFFFF",
                borderRadius: "12px",
                padding: "12px 16px",
                textAlign: "center",
                fontSize: "16px",
                fontWeight: 700,
                display: "flex",
                justifyContent: "center",
              }}
            >
              Pesan via WhatsApp
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          {["10 Tema Niche KOL", "Kalkulator Paket & Add-On", "Ekspor PDF A4 Siap Kirim"].map(
            (pill) => (
              <div
                key={pill}
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #D4CFC4",
                  borderRadius: "12px",
                  padding: "10px 18px",
                  fontSize: "18px",
                  fontWeight: 700,
                  display: "flex",
                }}
              >
                {pill}
              </div>
            )
          )}
        </div>
      </div>
    ),
    size
  );
}
