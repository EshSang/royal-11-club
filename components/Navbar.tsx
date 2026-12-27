"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Players", "/players"],
  ["Matches", "/matches"],
  ["Rankings", "/rankings"],
  // ["Statistics", "/statistics"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    fn();
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <header
      style={{
        position: "fixed",
        zIndex: 50,
        width: "100%",
        height: 82,
        display: "flex",
        alignItems: "center",
        transition: "0.3s",
        background: scrolled
          ? "rgba(16,11,20,.94)"
          : "linear-gradient(rgba(16,11,20,.78),transparent)",
        borderBottom: scrolled
          ? "1px solid rgba(212,175,55,.14)"
          : "1px solid transparent",
        backdropFilter: "blur(16px)",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link
          href="/"
          style={{ display: "flex", alignItems: "center", gap: 11 }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              border: "1px solid #d4af37",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              background: "#301238",
              boxShadow: "0 0 22px rgba(212,175,55,.12)",
            }}
          >
            <span
              style={{
                fontFamily: "Georgia",
                color: "#f4d477",
                fontWeight: 900,
                fontSize: 17,
                
              }}
            >
              <img src="/royal11.ico" alt="Royal 11 Logo" style={{ width: 32, height: 32 }} />
            </span>
          </div>
          <div>
            <div
              style={{
                fontFamily: "Georgia",
                fontWeight: 800,
                letterSpacing: ".08em",
                fontSize: 16,
              }}
            >
              ROYAL 11
            </div>
            <div
              style={{
                fontSize: 8,
                color: "#d4af37",
                letterSpacing: ".28em",
                marginTop: 3,
              }}
            >
              CRICKET CLUB
            </div>
          </div>
        </Link>
        <nav
          style={{ display: "flex", alignItems: "center", gap: 22 }}
          className="desktop-nav"
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={`nav-link ${pathname === href ? "active" : ""}`}
            >
              {label === "About" ? "About Us" : label}
            </Link>
          ))}
        </nav>
        <Link
          href="/matches"
          className="btn btn-primary desktop-next"
          style={{ minHeight: 42, padding: "0 15px" }}
        >
          Next Match
        </Link>
        <button
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          style={{
            display: "none",
            background: "rgba(212,175,55,.08)",
            border: "1px solid rgba(212,175,55,.24)",
            borderRadius: 10,
            color: "#f4d477",
            width: 44,
            height: 44,
            placeItems: "center",
          }}
          className="menu-btn"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <div
          className="mobile-nav"
          style={{
            position: "absolute",
            top: 82,
            left: 0,
            right: 0,
            padding: "18px 24px 24px",
            maxHeight: "calc(100vh - 82px)",
            overflowY: "auto",
            background: "rgba(16,11,20,.98)",
            borderBottom: "1px solid rgba(212,175,55,.18)",
            display: "grid",
            gap: 6,
            boxShadow: "0 24px 40px rgba(0,0,0,.4)",
          }}
        >
          {links.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              style={{
                padding: "13px 10px",
                borderRadius: 9,
                color: pathname === href ? "#f4d477" : "#e7e0e9",
                background:
                  pathname === href ? "rgba(212,175,55,.08)" : "transparent",
                fontSize: 13,
                letterSpacing: ".08em",
                textTransform: "uppercase",
              }}
            >
              {label === "About" ? "About Us" : label}
            </Link>
          ))}
        </div>
      )}
      <style>{`@media(max-width:1100px){.desktop-nav{display:none!important}.menu-btn{display:block!important}.desktop-next{display:none!important}}@media(min-width:1101px){.mobile-nav{display:none!important}}`}</style>
    </header>
  );
}
