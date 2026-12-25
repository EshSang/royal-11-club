import Link from "next/link";
import { Phone, MapPin } from "lucide-react";

function SocialIcon({
  name,
}: {
  name: "facebook" | "instagram" | "tiktok";
}) {
  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
          fill="currentColor"
          d="M13.7 22v-9h3l.45-3.5h-3.45V7.32c0-1.01.28-1.7 1.73-1.7h1.85V2.46a24.7 24.7 0 0 0-2.69-.14c-2.67 0-4.49 1.63-4.49 4.62V9.5H7.1V13h3V22h3.6Z"
        />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.7 3c.35 2.5 1.65 4.08 4.3 4.24v3.18a9.3 9.3 0 0 1-4.24-1.1v6.3A6.04 6.04 0 1 1 10.9 9.62v3.3a2.87 2.87 0 1 0 2.68 2.87V3h3.12Z"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(212,175,55,.14)",
        background: "#0b080d",
        padding: "64px 0 24px",
      }}
    >
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "1.5fr 1fr 1fr 1.2fr",
          gap: 40,
        }}
      >
        <div>
          <div style={{ fontFamily: "Georgia", fontSize: 24, fontWeight: 800 }}>
            ROYAL <span className="gold-text">11</span>
          </div>
          <p className="section-copy" style={{ fontSize: 13, marginTop: 16 }}>
            One team. One dream. One royal legacy.
          </p>
        </div>
        <div>
          <b style={{ fontSize: 12, color: "#d4af37", letterSpacing: ".16em" }}>
            CLUB
          </b>
          <div
            style={{
              display: "grid",
              gap: 10,
              marginTop: 18,
              fontSize: 14,
              color: "#aaa2ae",
            }}
          >
            <Link href="/about">About Us</Link>
            <Link href="/players">Our Players</Link>
            <Link href="/gallery">Gallery</Link>
          </div>
        </div>
        <div>
          <b style={{ fontSize: 12, color: "#d4af37", letterSpacing: ".16em" }}>
            CRICKET
          </b>
          <div
            style={{
              display: "grid",
              gap: 10,
              marginTop: 18,
              fontSize: 14,
              color: "#aaa2ae",
            }}
          >
            <Link href="/matches">Match Center</Link>
            <Link href="/rankings">Rankings</Link>
            <Link href="/statistics">Statistics</Link>
          </div>
        </div>
        <div>
          <b style={{ fontSize: 12, color: "#d4af37", letterSpacing: ".16em" }}>
            CONNECT
          </b>
          <div
            style={{
              display: "grid",
              gap: 12,
              marginTop: 18,
              fontSize: 13,
              color: "#aaa2ae",
            }}
          >
            <span style={{ display: "flex", gap: 8 }}>
              <Phone size={16} /> 070 262 0845
            </span>
            <span style={{ display: "flex", gap: 8 }}>
              <MapPin size={16} />
              Hanwella
            </span>
            <div style={{ display: "flex", gap: 12 }}>
              <Link
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Royal 11 on Facebook"
                title="Facebook"
                style={{
                  width: 36,
                  height: 36,
                  display: "grid",
                  placeItems: "center",
                  border: "1px solid rgba(212,175,55,.28)",
                  borderRadius: "50%",
                  color: "#d4af37",
                }}
              >
                <SocialIcon name="facebook" />
              </Link>
              <Link
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Royal 11 on Instagram"
                title="Instagram"
                style={{
                  width: 36,
                  height: 36,
                  display: "grid",
                  placeItems: "center",
                  border: "1px solid rgba(212,175,55,.28)",
                  borderRadius: "50%",
                  color: "#d4af37",
                }}
              >
                <SocialIcon name="instagram" />
              </Link>
              <Link
                href="https://www.tiktok.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Royal 11 on TikTok"
                title="TikTok"
                style={{
                  width: 36,
                  height: 36,
                  display: "grid",
                  placeItems: "center",
                  border: "1px solid rgba(212,175,55,.28)",
                  borderRadius: "50%",
                  color: "#d4af37",
                }}
              >
                <SocialIcon name="tiktok" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div
        className="container"
        style={{
          borderTop: "1px solid rgba(255,255,255,.06)",
          marginTop: 50,
          paddingTop: 22,
          fontSize: 12,
          color: "#777079",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>© 2026 Royal Eleven Cricket Club</span>
        {/* <span>Sample club website</span> */}
      </div>
    </footer>
  );
}
