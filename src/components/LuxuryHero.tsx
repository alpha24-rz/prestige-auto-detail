"use client";

import { useEffect, useState } from "react";
import { STUDIO } from "@/data/studio";

interface LuxuryHeroProps {
  onFocusReservation: () => void;
}

export function LuxuryHero({ onFocusReservation }: LuxuryHeroProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    let rafId: number | null = null;
    const update = () => {
      const next = Math.max(0, Math.min(1, window.scrollY / 420));
      setScrollProgress(next);
    };

    const onScroll = () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scale = 1 - scrollProgress * 0.12;
  const radius = Math.round(scrollProgress * 42);
  const watermarkShift = Math.round(scrollProgress * 90);
  const watermarkOpacity = Math.max(0.05, 0.22 - scrollProgress * 0.16);

  return (
    <section id="top" className="homie-hero">
      <div
        className="homie-hero-bg"
        style={{
          transform: `scale(${scale.toFixed(4)})`,
          borderRadius: `${radius}px`,
        }}
      >
        <img
          src={STUDIO.heroImage}
          alt="Ilustrasi editorial Porsche 911 GT3 RS untuk pratinjau Prestige Auto Detailer"
          width={1600}
          height={1067}
          fetchPriority="high"
          className="homie-hero-img"
        />
        <div className="homie-hero-scrim" aria-hidden="true" />
      </div>

      <div
        className="homie-hero-watermark"
        aria-hidden="true"
        style={{
          transform: `translateY(${watermarkShift}px)`,
          opacity: watermarkOpacity,
        }}
      >
        {STUDIO.watermark}
      </div>

      <div className="homie-hero-inner">
        <h1>The Art of Automotive Preservation.</h1>
        <p className="homie-hero-sub">
          {STUDIO.tagline} · Hang Lekir &amp; Alam Sutera
        </p>
        <div className="homie-hero-cta">
          <a
            href="#reservasi"
            id="hero-reserve-cta"
            className="btn-kinetic btn-kinetic-light"
            onClick={onFocusReservation}
          >
            <span>Reservasi</span>
            <span className="btn-kinetic-disc" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                <path
                  d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
