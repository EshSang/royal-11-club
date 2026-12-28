"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const photos = [
  {
    src: "644710830_122104803627270508_1551301206655363165_n.jpg",
    category: "Celebrations",
    title: "A moment to celebrate",
  },
  {
    src: "644223191_122104803723270508_7797131869857666503_n.jpg",
    category: "Tournaments",
    title: "Team champions",
  },
  {
    src: "645462744_122104806951270508_1145327147609830576_n.jpg",
    category: "Celebrations",
    title: "Trophy presentation",
  },
  {
    src: "646448899_122104811079270508_1466968613824132602_n.jpg",
    category: "Celebrations",
    title: "A winning moment",
  },
  {
    src: "644100292_122104811091270508_8975192666854073544_n.jpg",
    category: "Celebrations",
    title: "On the awards ground",
  },
  {
    src: "645337323_122104811259270508_6592832898438992927_n.jpg",
    category: "Celebrations",
    title: "Celebrating the team",
  },
  {
    src: "644710089_122104811481270508_7775883822938042266_n.jpg",
    category: "Players",
    title: "A player’s achievement",
  },
  {
    src: "644195437_122104811493270508_3225035621504376198_n.jpg",
    category: "Tournaments",
    title: "The team and its trophies",
  },
  {
    src: "644840242_122104811601270508_2151335721452438598_n.jpg",
    category: "Matches",
    title: "On the field with the officials",
  },
  {
    src: "644550310_122104814595270508_197555435993119657_n.jpg",
    category: "Matches",
    title: "Match-day team photo",
  },
  {
    src: "644223863_122104814607270508_4382110999694707644_n.jpg",
    category: "Matches",
    title: "Together after the match",
  },
  {
    src: "644119389_122104814703270508_8183749380126855300_n.jpg",
    category: "Players",
    title: "A young player’s milestone",
  },
  {
    src: "645596079_122104814829270508_2691408707494157828_n.jpg",
    category: "Celebrations",
    title: "A special presentation",
  },
  {
    src: "645480655_122104814817270508_6833133748811563483_n.jpg",
    category: "Celebrations",
    title: "A team celebration",
  },
  {
    src: "645473446_122104814901270508_179088530458024754_n.jpg",
    category: "Players",
    title: "Player spotlight",
  },
  {
    src: "644703120_122104814889270508_8856099114026600575_n.jpg",
    category: "Players",
    title: "Holding the trophy",
  },
  {
    src: "666915797_122109585249270508_5501168747086069362_n.jpg",
    category: "Players",
    title: "Team leaders with their awards",
  },
  {
    src: "739252418_122117218503270508_5692628444105303977_n.jpg",
    category: "Celebrations",
    title: "A trophy handover",
  },
  {
    src: "743017061_122117699583270508_655978362055387051_n.jpg",
    category: "Tournaments",
    title: "Tournament presentation",
  },
  {
    src: "742930070_122117780913270508_3177467635862047814_n.jpg",
    category: "Tournaments",
    title: "Champions of the season",
  },
  {
    src: "747160847_122117782875270508_1441323913289678750_n.jpg",
    category: "Celebrations",
    title: "A proud moment",
  },
  {
    src: "745715014_122117782707270508_8654178113157448116_n.jpg",
    category: "Tournaments",
    title: "Award ceremony",
  },
  {
    src: "744860404_122117782857270508_6176321506130564696_n.jpg",
    category: "Celebrations",
    title: "Celebrating the win",
  },
  {
    src: "745961480_122117782995270508_2170688306962088594_n.jpg",
    category: "Tournaments",
    title: "The final presentation",
  },
  {
    src: "745442058_122117783013270508_1304378947372840643_n.jpg",
    category: "Tournaments",
    title: "A moment on the podium",
  },
  {
    src: "854881388_122127085983270508_8785372765282909107_n.jpg",
    category: "Tournaments",
    title: "Championship team photo",
  },
  {
    src: "923300256_122130508449270508_5319899880390534801_n.jpg",
    category: "Matches",
    title: "A day on the field",
  },
];

const categories = [
  "All",
  "Matches",
  "Players",
  "Celebrations",
  "Tournaments",
];

const imagePath = (filename: string) => `/images/gallery/${filename}`;

export default function GalleryPage() {
  const [category, setCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const filteredPhotos = photos
    .map((photo, index) => ({ ...photo, index }))
    .filter(({ category: photoCategory }) =>
      category === "All" || photoCategory === category
    );
  const selectedPhoto =
    selectedIndex === null ? null : photos[selectedIndex];

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) =>
          current === null ? null : (current - 1 + photos.length) % photos.length
        );
      }
      if (event.key === "ArrowRight") {
        setSelectedIndex((current) =>
          current === null ? null : (current + 1) % photos.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedIndex]);

  return (
    <main>
      <section
        className="page-hero gallery-hero"
        style={{
          backgroundImage: `url('${imagePath(photos[0].src)}')`,
        }}
      >
        <div className="container gallery-hero-content">
          <span className="eyebrow">Royal 11 in frame</span>
          <h1 className="section-title">
            Club <span className="gold-text">gallery</span>
          </h1>
          <p>Every match, milestone and memory — all part of our story.</p>
        </div>
      </section>

      <section className="section gallery-section">
        <div className="container">
          <div className="gallery-toolbar">
            <div>
              <span className="eyebrow">The moments that make us</span>
              <h2 className="gallery-heading">
                Made <span className="gold-text">together.</span>
              </h2>
            </div>
            <p className="gallery-count">
              <strong>{filteredPhotos.length}</strong>
              <span>{category === "All" ? "memories" : category.toLowerCase()}</span>
            </p>
          </div>

          <div className="gallery-filters" aria-label="Filter gallery">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`gallery-filter${item === category ? " is-active" : ""}`}
                aria-pressed={item === category}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filteredPhotos.map(({ src, category: photoCategory, title, index }) => (
              <button
                key={src}
                type="button"
                className="gallery-card"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View photo: ${title}`}
              >
                <Image
                  src={imagePath(src)}
                  alt={title}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw"
                  className="gallery-card-image"
                />
                <span className="gallery-card-overlay">
                  <span className="gallery-card-category">{photoCategory}</span>
                  <span className="gallery-card-title">{title}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedPhoto && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            className="gallery-lightbox-close"
            aria-label="Close photo"
            onClick={() => setSelectedIndex(null)}
          >
            <X />
          </button>
          <button
            type="button"
            className="gallery-lightbox-nav gallery-lightbox-prev"
            aria-label="Previous photo"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedIndex((current) =>
                current === null ? 0 : (current - 1 + photos.length) % photos.length
              );
            }}
          >
            <ChevronLeft />
          </button>
          <div
            className="gallery-lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={imagePath(selectedPhoto.src)}
              alt={selectedPhoto.title}
              fill
              sizes="90vw"
              className="gallery-lightbox-image"
              priority
            />
            <p className="gallery-lightbox-caption">
              <span>{selectedPhoto.category}</span>
              {selectedPhoto.title}
            </p>
          </div>
          <button
            type="button"
            className="gallery-lightbox-nav gallery-lightbox-next"
            aria-label="Next photo"
            onClick={(event) => {
              event.stopPropagation();
              setSelectedIndex((current) =>
                current === null ? 0 : (current + 1) % photos.length
              );
            }}
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </main>
  );
}
