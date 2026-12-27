"use client";
import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";


const photos = [
  ["1531415074968-036ba1b575da", "Matches"],
  ["1540747913346-19e32dc3e97e", "Matches"],
  ["1624526267942-ab0ff8a3e972", "Training"],
  ["1594470117722-de4b9a02ebba", "Players"],
  ["1562077772-3bd90403f433", "Celebrations"],
  ["1575361204480-aadea25e6e68", "Tournaments"],
  ["1629280977051-f3dfcfdc69b5", "Players"],
  ["1593766827228-8737b4534aa6", "Training"],
];


export default function GalleryPage() {
  const [cat, setCat] = useState("All");
  const [selected, setSelected] = useState<string | null>(null);
  const shown = photos.filter(([, c]) => cat === "All" || c === cat);
  return (
    <main>
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1562077772-3bd90403f433?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="container">
          <span className="eyebrow">Royal 11 in frame</span>
          <h1 className="section-title">
            Club <span className="gold-text">gallery</span>
          </h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
              marginBottom: 24,
            }}
          >
            {[
              "All",
              "Matches",
              "Players",
              "Training",
              "Celebrations",
              "Tournaments",
            ].map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className="btn"
                style={{
                  cursor: "pointer",
                  minHeight: 38,
                  background: c === cat ? "#d4af37" : "transparent",
                  color: c === cat ? "#160e1a" : "#d4af37",
                }}
              >
                {c}
              </button>
            ))}
          </div>
          <div style={{ columns: "3 280px", columnGap: 12 }}>
            {shown.map(([photo, c], i) => (
              <button
                key={photo}
                onClick={() => setSelected(photo)}
                style={{
                  width: "100%",
                  height: i % 3 === 0 ? 360 : 270,
                  position: "relative",
                  display: "block",
                  marginBottom: 12,
                  border: 0,
                  padding: 0,
                  cursor: "zoom-in",
                  overflow: "hidden",
                  breakInside: "avoid",
                }}
              >
                <Image
                  src={`https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=700&q=85`}
                  alt={c}
                  fill
                  sizes="33vw"
                  style={{ objectFit: "cover" }}
                />
              </button>
            ))}
          </div>
        </div>
      </section>
      {selected && (
        <div
          className="gallery-lightbox"
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            zIndex: 100,
            inset: 0,
            background: "rgba(10,6,12,.94)",
            display: "grid",
            placeItems: "center",
            padding: 30,
          }}
        >
          <button
            aria-label="Close"
            style={{
              position: "absolute",
              right: 24,
              top: 24,
              color: "white",
              background: "none",
              border: 0,
            }}
          >
            <X />
          </button>
          <div
            className="gallery-lightbox-content"
            style={{
              position: "relative",
              width: "min(1000px, 100%)",
              height: "min(80vh, 800px)",
            }}
          >
            <Image
              src={`https://images.unsplash.com/photo-${selected}?auto=format&fit=crop&w=1400&q=90`}
              alt="Gallery preview"
              fill
              sizes="90vw"
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
      )}
    </main>
  );
}
