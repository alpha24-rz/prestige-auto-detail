"use client";

import { KeyboardEvent, useMemo, useRef, useState } from "react";
import {
  STUDIO_TREATMENTS,
  TREATMENT_TABS,
  type TreatmentCategory,
} from "@/data/studio";

interface TreatmentAtelierProps {
  onPickTreatment: (reservationValue: string) => void;
  onAnnounce: (message: string) => void;
}

export function TreatmentAtelier({
  onPickTreatment,
  onAnnounce,
}: TreatmentAtelierProps) {
  const [activeCategory, setActiveCategory] = useState<"semua" | TreatmentCategory>("semua");
  const [searchQuery, setSearchQuery] = useState("");

  const searchRef = useRef<HTMLInputElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const filteredTreatments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STUDIO_TREATMENTS.filter((item) => {
      const matchesCat =
        activeCategory === "semua" || item.category === activeCategory;
      const haystack = `${item.title} ${item.tagline} ${item.keywords}`.toLowerCase();
      return matchesCat && (!q || haystack.includes(q));
    });
  }, [activeCategory, searchQuery]);

  const activeTabObj =
    TREATMENT_TABS.find((tab) => tab.key === activeCategory) ??
    TREATMENT_TABS[0];

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % TREATMENT_TABS.length;
    if (event.key === "ArrowLeft")
      nextIdx = (idx - 1 + TREATMENT_TABS.length) % TREATMENT_TABS.length;
    if (event.key === "Home") nextIdx = 0;
    if (event.key === "End") nextIdx = TREATMENT_TABS.length - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      const target = TREATMENT_TABS[nextIdx];
      setActiveCategory(target.key);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <section
      id="layanan"
      className="treatments-section"
      aria-labelledby="treatments-heading"
    >
      <div className="container">
        <div className="section-center-head">
          <h2 id="treatments-heading">Layanan Studio</h2>
          <p>Pilih perawatan dan proteksi yang sesuai untuk kendaraan Anda.</p>
        </div>

        <div className="catalog-controls">
          <div
            className="filter-tabs"
            role="tablist"
            aria-label="Filter kategori layanan"
          >
            {TREATMENT_TABS.map((tab, idx) => {
              const isSelected = activeCategory === tab.key;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={tab.id}
                  className="tab-btn"
                  aria-selected={isSelected}
                  aria-controls="treatment-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveCategory(tab.key)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="search-inline">
            <label htmlFor="treatment-search" className="sr-only">
              Cari layanan studio
            </label>
            <input
              ref={searchRef}
              type="search"
              id="treatment-search"
              placeholder="Cari PPF, coating, poles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div
          id="treatment-panel"
          role="tabpanel"
          aria-labelledby={activeTabObj.id}
        >
          {filteredTreatments.length > 0 ? (
            <div className="cards-grid">
              {filteredTreatments.map((item) => {
                const isFeatured =
                  Boolean(item.featured) &&
                  activeCategory === "semua" &&
                  !searchQuery.trim();
                return (
                  <article
                    key={item.index}
                    className={`homie-card${isFeatured ? " is-featured" : ""}`}
                  >
                    <div className="homie-card-media">
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        width={item.imageWidth}
                        height={item.imageHeight}
                        loading="lazy"
                        style={{ objectPosition: item.imagePosition }}
                      />
                      <div className="homie-card-scrim" aria-hidden="true" />
                      <div className="homie-card-overlay">
                        <span className="homie-card-cat">
                          {item.categoryLabel}
                        </span>
                        <h3>{item.title}</h3>
                      </div>
                    </div>

                    <div className="homie-card-body">
                      <p className="homie-card-tagline">{item.tagline}</p>

                      <div className="chip-row">
                        {item.highlights.map((chip) => (
                          <span key={chip} className="chip">
                            {chip}
                          </span>
                        ))}
                      </div>

                      <div className="homie-card-foot">
                        <span className="card-index-label">{item.index}</span>
                        <button
                          type="button"
                          className="btn btn-dark"
                          onClick={() => onPickTreatment(item.reservationValue)}
                        >
                          Reservasi
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div id="treatment-empty-state" className="empty-state">
              <h3>Layanan belum ditemukan.</h3>
              <p>
                Tampilkan kembali seluruh layanan atau konsultasikan langsung dengan tim studio.
              </p>
              <div className="empty-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  id="reset-treatment-filter"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("semua");
                    searchRef.current?.focus();
                    onAnnounce("Filter diatur ulang. Menampilkan 5 layanan.");
                  }}
                >
                  Tampilkan Semua
                </button>
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() =>
                    onPickTreatment("Konsultasi Kondisi Cat & Estimasi")
                  }
                >
                  Konsultasi
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
