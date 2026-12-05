import { ImageResponse } from "next/og";
import { getPublicRateCardByUsername } from "@/lib/rate-card-service";
import { getThemeTokens } from "@/lib/themes";
import { formatRupiah, getInitials } from "@/lib/utils";

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function CreatorOpenGraphImage(props: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await props.params;
  const data = await getPublicRateCardByUsername(username);

  if (!data) {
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
            justifyContent: "center",
            alignItems: "center",
            gap: "16px",
            fontFamily: "sans-serif",
          }}
        >
          <div style={{ fontSize: "48px", fontWeight: 800, display: "flex" }}>
            myratecard.web.id
          </div>
          <div style={{ fontSize: "24px", color: "#4A4A46", display: "flex" }}>
            Rate Card & Media Kit Gratis untuk Kreator Indonesia
          </div>
        </div>
      ),
      size
    );
  }

  const theme = getThemeTokens(data.theme);
  const bg = theme.swatches[0];
  const ink = theme.isDark ? "#F5F1E8" : "#141413";
  const muted = theme.isDark ? "#C2B9A7" : "#4A4A46";
  const cardBg = theme.isDark ? "#171512" : "#FFFFFF";
  const cardBorder = theme.isDark ? "#2E2A25" : "#D4CFC4";
  const accent = theme.swatches[2];
  const accentText = theme.badgeOnSwatchDarkText ? "#0E0D0C" : "#FFFFFF";

  const allPrices = [...data.singleServices, ...data.bundles]
    .map((item) => item.price)
    .filter((price) => price > 0);
  const startingPrice = allPrices.length > 0 ? Math.min(...allPrices) : null;
  const topMetrics = data.metrics.slice(0, 3);
  const initials = getInitials(data.creatorName);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: bg,
          color: ink,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "52px 64px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              backgroundColor: accent,
              color: accentText,
              borderRadius: theme.previewRadiusClass === "rounded-none" ? "0px" : "10px",
              padding: "8px 18px",
              fontSize: "18px",
              fontWeight: 800,
              display: "flex",
            }}
          >
            OFFICIAL RATE CARD {data.year}
          </div>

          <div
            style={{
              fontSize: "20px",
              fontWeight: 700,
              color: muted,
              display: "flex",
            }}
          >
            myratecard.web.id/{data.username}
          </div>
        </div>

        {/* Center Identity */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "36px",
          }}
        >
          <div
            style={{
              width: "136px",
              height: "136px",
              borderRadius: theme.previewRadiusClass === "rounded-none" ? "0px" : "24px",
              backgroundColor: accent,
              color: accentText,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "52px",
              fontWeight: 800,
              flexShrink: 0,
            }}
          >
            {initials}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div
              style={{
                fontSize: "56px",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                display: "flex",
              }}
            >
              {data.creatorName}
            </div>
            <div
              style={{
                fontSize: "25px",
                fontWeight: 600,
                color: muted,
                display: "flex",
              }}
            >
              {data.creatorRole || "Content Creator & KOL"}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                fontSize: "20px",
                color: muted,
              }}
            >
              {data.instagramHandle ? <span>{data.instagramHandle}</span> : null}
              {data.location ? <span>{data.location}</span> : null}
            </div>
          </div>
        </div>

        {/* Bottom Metrics + Starting Rate */}
        <div
          style={{
            display: "flex",
            alignItems: "stretch",
            justifyContent: "space-between",
            gap: "18px",
          }}
        >
          <div style={{ display: "flex", gap: "16px", flex: 1 }}>
            {topMetrics.map((metric) => (
              <div
                key={metric.id}
                style={{
                  flex: 1,
                  backgroundColor: cardBg,
                  border: `2px solid ${cardBorder}`,
                  borderRadius: theme.previewRadiusClass === "rounded-none" ? "0px" : "16px",
                  padding: "16px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <span style={{ fontSize: "30px", fontWeight: 800 }}>
                  {metric.value}
                </span>
                <span style={{ fontSize: "16px", color: muted }}>
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          {startingPrice !== null ? (
            <div
              style={{
                backgroundColor: accent,
                color: accentText,
                borderRadius: theme.previewRadiusClass === "rounded-none" ? "0px" : "16px",
                padding: "16px 26px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "4px",
              }}
            >
              <span style={{ fontSize: "15px", fontWeight: 700, opacity: 0.9 }}>
                MULAI DARI
              </span>
              <span style={{ fontSize: "28px", fontWeight: 800 }}>
                {formatRupiah(startingPrice)}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    ),
    size
  );
}
