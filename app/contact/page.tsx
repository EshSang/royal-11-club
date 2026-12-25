import Link from "next/link";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";

export default function ContactPage() {
  return (
    <main>
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1800&q=85')",
        }}
      >
        <div className="container">
          <span className="eyebrow">Get in touch</span>
          <h1 className="section-title">
            Join the <span className="gold-text">royal legacy</span>
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-details">
            <span className="eyebrow">Club office</span>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(2.2rem,4vw,3.5rem)" }}
            >
              Let’s talk
              <br />
              <span className="gold-text">cricket.</span>
            </h2>
            <div className="contact-detail">
              <Phone size={18} />
              <span>070 262 0845</span>
            </div>
            <div className="contact-detail">
              <MapPin size={18} />
              <span>Hanwella</span>
            </div>
            <p className="section-copy" style={{ marginTop: 26 }}>
              Find us at our home ground or follow the season through the match
              center.
            </p>
          </div>

          <div
            className="contact-ground"
            style={{
              backgroundImage:
                "linear-gradient(180deg,rgba(16,11,20,.08) 5%,rgba(16,11,20,.88) 100%),url('https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1400&q=90')",
            }}
          >
            <div className="contact-ground-mark">R11</div>
            <div className="contact-ground-copy">
              <span className="eyebrow">Our home ground</span>
              <h2>Where royal pride plays.</h2>
              <p>Royal Cricket Ground · City</p>
              <Link href="/matches" className="btn btn-primary">
                Explore match center <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
