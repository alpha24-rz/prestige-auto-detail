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
  const [selectedIndex, setSelectedIndex] = useState<string>(
    STUDIO_TREATMENTS[0].index
  );

  const searchRef = useRef<HTMLInputElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const filteredTreatments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STUDIO_TREATMENTS.filter((item) => {
      const matchesCat =
        activeCategory === "semua" || item.category === activeCategory;
      const haystack = `${item.title} ${item.summary} ${item.keywords}`.toLowerCase();
      return matchesCat && (!q || haystack.includes(q));
    });
  }, [activeCategory, searchQuery]);

  const activeTreatment =
    filteredTreatments.find((item) => item.index === selectedIndex) ??
    filteredTreatments[0] ??
    null;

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
      className="treatments-section on-light"
      aria-labelledby="treatments-heading"
    >
      <div className="container">
        <div className="section-header-split">
          <div>
            <div className="motif-line" aria-hidden="true">
              <span className="motif-bar" />
              <span className="motif-label">PROGRAM PERAWATAN &amp; PROTEKSI</span>
            </div>
            <h2 id="treatments-heading" className="section-heading">
              Solusi proteksi <em>menyeluruh</em> untuk setiap panel.
            </h2>
            <p className="section-desc">
              Pilih kategori perawatan di bawah ini untuk meninjau cakupan pengerjaan. Rekomendasi paket dan estimasi biaya ditentukan berdasarkan inspeksi kondisi cat serta dimensi kendaraan Anda.
            </p>
          </div>

          <div className="toolbar-stack">
            <div className="field-group">
              <label htmlFor="treatment-search">Cari jenis perawatan</label>
              <input
                ref={searchRef}
                type="search"
                id="treatment-search"
                placeholder="Cari layanan, misalnya: PPF, coating, atau poles"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-describedby="treatment-count"
              />
            </div>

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

            <p id="treatment-count" className="filter-meta" aria-live="polite">
              {filteredTreatments.length === 0
                ? "Tidak ada layanan yang sesuai dengan kata kunci tersebut."
                : `Menampilkan ${filteredTreatments.length} program perawatan studio.`}
            </p>
          </div>
        </div>

        <div
          id="treatment-panel"
          role="tabpanel"
          aria-labelledby={activeTabObj.id}
        >
          {filteredTreatments.length > 0 && activeTreatment ? (
            <div className="treatment-layout">
              <ol className="ledger-list" id="treatment-list">
                {filteredTreatments.map((item) => {
                  const isCurrent = item.index === activeTreatment.index;
                  return (
                    <li
                      key={item.index}
                      className={`ledger-item${isCurrent ? " is-active" : ""}`}
                    >
                      <button
                        type="button"
                        className="ledger-trigger"
                        aria-pressed={isCurrent}
                        onClick={() => setSelectedIndex(item.index)}
                      >
                        <span className="ledger-num" aria-hidden="true">
                          {item.index}
                        </span>
                        <span>
                          <span className="ledger-title">{item.title}</span>
                          <span className="ledger-excerpt">{item.summary}</span>
                        </span>
                        <span className="ledger-tag">{item.categoryLabel}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <article className="treatment-stage" aria-live="polite">
                <div className="treatment-media">
                  <img
                    src={activeTreatment.imageSrc}
                    alt={activeTreatment.imageAlt}
                    width={activeTreatment.imageWidth}
                    height={activeTreatment.imageHeight}
                    loading="lazy"
                    style={{ objectPosition: activeTreatment.imagePosition }}
                  />
                  <span className="media-caption-chip">
                    {activeTreatment.imageCaption}
                  </span>
                </div>

                <div className="treatment-body">
                  <div className="stage-meta-row">
                    <span>Program {activeTreatment.index}</span>
                    <span>{activeTreatment.categoryLabel}</span>
                  </div>

                  <h3>{activeTreatment.title}</h3>
                  <p className="treatment-summary">{activeTreatment.summary}</p>

                  <p className="treatment-points-label">
                    Cakupan standar pengerjaan
                  </p>
                  <ul className="treatment-points">
                    {activeTreatment.processPoints.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    className="btn btn-dark btn-full"
                    onClick={() =>
                      onPickTreatment(activeTreatment.reservationValue)
                    }
                  >
                    Reservasi {activeTreatment.shortTitle}
                  </button>
                </div>
              </article>
            </div>
          ) : (
            <div id="treatment-empty-state" className="empty-state">
              <p className="state-title">
                Program perawatan yang dicari belum ditemukan pada daftar ini.
              </p>
              <p className="state-desc">
                Tampilkan kembali seluruh layanan studio atau konsultasikan kebutuhan khusus kendaraan Anda secara langsung dengan tim resepsionis.
              </p>
              <div className="empty-actions">
                <button
                  type="button"
                  className="btn btn-outline-dark"
                  id="reset-treatment-filter"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("semua");
                    searchRef.current?.focus();
                    onAnnounce(
                      "Filter layanan diatur ulang. Menampilkan seluruh 5 program perawatan."
                    );
                  }}
                >
                  Tampilkan Semua Layanan
                </button>
                <button
                  type="button"
                  className="btn btn-dark"
                  onClick={() =>
                    onPickTreatment("Konsultasi Kondisi Cat & Estimasi Paket")
                  }
                >
                  Konsultasi dengan Studio
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

