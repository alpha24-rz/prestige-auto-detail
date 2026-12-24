"use client";

import { useEffect, useState } from "react";
import { STUDIO } from "@/data/studio";

interface LuxuryHeroProps {
  statusState: "checking" | "open" | "closed";
  statusText: string;
  onFocusReservation: () => void;
}

export function LuxuryHero({
  statusState,
  statusText,
  onFocusReservation,
}: LuxuryHeroProps) {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    let rafId: number | null = null;
    const update = () => {
      const clamped = Math.min(window.scrollY, 720);
      setParallaxY(clamped * 0.16);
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

  return (
    <section id="top" className="hero-stage">
      <div className="hero-canvas">
        <div className="hero-bg-wrap">
          <img
            src={STUDIO.heroImage}
            alt="Ilustrasi editorial Porsche 911 GT3 RS di depan arsitektur kaca gelap untuk pratinjau Prestige Auto Detailer"
            width={1600}
            height={1067}
            fetchPriority="high"
            className="hero-bg-img"
            style={{
              transform: `scale(1.06) translate3d(0, ${parallaxY.toFixed(1)}px, 0)`,
            }}
          />
          <div className="hero-scrim" aria-hidden="true" />
        </div>

        <div className="hero-grid-lines" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="container hero-content">
          <div className="hero-layout">
            <div>
              <p className="hero-kicker">
                <span className="motif-bar motif-bar-dark" aria-hidden="true" />
                Hang Lekir, Jakarta Selatan &amp; Alam Sutera · Est. {STUDIO.foundedYear}
              </p>

              <h1>
                Proteksi cat &amp; detailing berstandar <em>kolektor</em>.
              </h1>

              <p className="hero-lead">
                Prestige Auto Detailer menghadirkan auto detailing, paint correction, nano-ceramic coating, hingga pemasangan V-KOOL Paint Protection Film dalam ruang isolasi khusus bagi kendaraan mewah, sportscar, dan supercar.
              </p>

              <div
                className="hero-status"
                id="studio-status"
                data-state={statusState}
              >
                <span className="status-indicator" aria-hidden="true" />
                <span>{statusText}</span>
              </div>

              <div className="hero-actions">
                <a
                  href="#reservasi"
                  id="hero-reserve-cta"
                  className="btn btn-amber"
                  onClick={onFocusReservation}
                >
                  Reservasi Studio
                </a>
                <a href="#layanan" className="btn btn-outline-light">
                  Jelajahi Layanan
                </a>
              </div>

              <p className="hero-editorial-note">
                Visual editorial pratinjau, siap diganti dengan dokumentasi unit &amp; workshop resmi Prestige Auto Detailer.
              </p>
            </div>

            <aside className="hero-atelier-card" aria-label="Ringkasan identitas studio">
              <p className="hero-atelier-title">PRESTIGE AUTO DETAILER (P.A.D)</p>
              <dl className="hero-atelier-list">
                <div className="hero-atelier-row">
                  <dt>Tahun Berdiri</dt>
                  <dd>Sejak {STUDIO.foundedYear}</dd>
                </div>
                <div className="hero-atelier-row">
                  <dt>Lokasi Studio Resmi</dt>
                  <dd>2 Cabang</dd>
                </div>
                <div className="hero-atelier-row">
                  <dt>Kemitraan Proteksi</dt>
                  <dd>V-KOOL PPF</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </div>

      <div className="facts-band" aria-label="Ringkasan operasional Prestige Auto Detailer">
        <div className="container">
          <dl className="facts-grid">
            <div className="fact-cell">
              <dt>Jam Operasional</dt>
              <dd className="fact-value">Senin - Sabtu</dd>
              <dd className="fact-sub">09.00 - 18.00 WIB (Minggu tutup)</dd>
            </div>
            <div className="fact-cell">
              <dt>Flagship Jakarta</dt>
              <dd className="fact-value">Jl. Hang Lekir No.25</dd>
              <dd className="fact-sub">Kebayoran Baru, Jakarta Selatan</dd>
            </div>
            <div className="fact-cell">
              <dt>Studio Tangerang</dt>
              <dd className="fact-value">Kompleks T8 No.39B</dd>
              <dd className="fact-sub">Alam Sutera · Ruang Isolasi PPF</dd>
            </div>
            <div className="fact-cell">
              <dt>Reservasi &amp; Konsultasi</dt>
              <dd className="fact-value fact-value-nowrap">
                <a
                  href={STUDIO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {STUDIO.whatsappDisplay}
                </a>
              </dd>
              <dd className="fact-sub">Telepon studio: {STUDIO.landlineDisplay}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

