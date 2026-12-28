"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { galleryPhotos as photos } from "@/data/gallery";

const categories = [
  "All",
  "Matches",
  "Players",
  "Celebrations",
  "Tournaments",
];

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
          backgroundImage: `url('${photos[0].src}')`,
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
                  src={src}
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
              src={selectedPhoto.src}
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
