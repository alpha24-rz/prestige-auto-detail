"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  RESERVATION_DAYS,
  RESERVATION_SERVICES,
  RESERVATION_SLOTS,
  STUDIO,
  STUDIO_BRANCHES,
  STUDIO_METRICS,
  type StudioBranch,
} from "@/data/studio";
import { HeritageSection } from "./HeritageSection";
import { LuxuryHero } from "./LuxuryHero";
import { StudioHeader } from "./StudioHeader";
import { TreatmentAtelier } from "./TreatmentAtelier";

interface ReservationErrors {
  branch?: string;
  service?: string;
  vehicle?: string;
  day?: string;
  slot?: string;
  name?: string;
}

function getJakartaDayName(): string {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const wib = new Date(utcMs + 7 * 3600000);
  const idx = wib.getDay();
  const names = ["", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  return idx >= 1 && idx <= 6 ? names[idx] : "";
}

async function copyToClipboard(text: string): Promise<boolean> {
  if (
    typeof navigator !== "undefined" &&
    navigator.clipboard &&
    window.isSecureContext
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }
  try {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(temp);
    return Boolean(ok);
  } catch {
    return false;
  }
}

export function StudioLanding() {
  const [branch, setBranch] = useState<string>(STUDIO_BRANCHES[0].name);
  const [service, setService] = useState<string>(RESERVATION_SERVICES[0]);
  const [vehicle, setVehicle] = useState<string>("");
  const [day, setDay] = useState<string>("");
  const [slot, setSlot] = useState<string>("");
  const [ownerName, setOwnerName] = useState<string>("");
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [formPhase, setFormPhase] = useState<"idle" | "loading" | "ready">("idle");
  const [composedMessage, setComposedMessage] = useState<string>("");
  const [copyReservationFeedback, setCopyReservationFeedback] = useState<string>("");
  const [copiedBranchId, setCopiedBranchId] = useState<string>("");
  const [announcement, setAnnouncement] = useState<string>("");

  const reservationRef = useRef<HTMLElement>(null);
  const branchRef = useRef<HTMLSelectElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const vehicleRef = useRef<HTMLInputElement>(null);
  const dayRef = useRef<HTMLSelectElement>(null);
  const slotRef = useRef<HTMLSelectElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const waLinkRef = useRef<HTMLAnchorElement>(null);
  const timerRef = useRef<number | null>(null);

  function announce(message: string) {
    setAnnouncement("");
    window.requestAnimationFrame(() => setAnnouncement(message));
  }

  useEffect(() => {
    const todayName = getJakartaDayName();
    if (todayName) {
      setDay((prev) => prev || todayName);
    }
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const errorCount = Object.values(errors).filter(Boolean).length;

  function focusReservationField() {
    if (formPhase === "ready") {
      setFormPhase("idle");
    }
    window.setTimeout(() => {
      if (!vehicle.trim()) {
        vehicleRef.current?.focus({ preventScroll: true });
      } else if (!day) {
        dayRef.current?.focus({ preventScroll: true });
      } else if (!slot) {
        slotRef.current?.focus({ preventScroll: true });
      } else {
        nameRef.current?.focus({ preventScroll: true });
      }
    }, 150);
  }

  function handlePickTreatment(chosenService: string) {
    setService(chosenService);
    setFormPhase("idle");
    setErrors((prev) => ({ ...prev, service: undefined }));
    reservationRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      vehicleRef.current?.focus({ preventScroll: true });
    }, 150);
    announce(`Layanan ${chosenService} dipilih pada formulir reservasi.`);
  }

  function handlePickBranch(chosenBranch: StudioBranch) {
    setBranch(chosenBranch.name);
    setFormPhase("idle");
    setErrors((prev) => ({ ...prev, branch: undefined }));
    reservationRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      vehicleRef.current?.focus({ preventScroll: true });
    }, 150);
    announce(`Studio ${chosenBranch.name} dipilih pada formulir reservasi.`);
  }

  async function handleCopyBranchAddress(chosenBranch: StudioBranch) {
    const ok = await copyToClipboard(chosenBranch.address);
    const msg = ok
      ? `Alamat ${chosenBranch.name} berhasil disalin.`
      : "Salin otomatis tidak tersedia.";
    setCopiedBranchId(ok ? chosenBranch.id : `err-${chosenBranch.id}`);
    announce(msg);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: ReservationErrors = {};
    if (!branch.trim()) nextErrors.branch = "Pilih lokasi studio.";
    if (!service.trim()) nextErrors.service = "Pilih layanan.";
    if (vehicle.trim().length < 2) {
      nextErrors.vehicle = "Masukkan merek dan model kendaraan.";
    }
    if (!day.trim()) nextErrors.day = "Pilih hari kunjungan.";
    if (!slot.trim()) nextErrors.slot = "Pilih sesi kedatangan.";
    if (ownerName.trim().length < 2) {
      nextErrors.name = "Masukkan nama lengkap (minimal 2 karakter).";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.branch) branchRef.current?.focus();
      else if (nextErrors.service) serviceRef.current?.focus();
      else if (nextErrors.vehicle) vehicleRef.current?.focus();
      else if (nextErrors.day) dayRef.current?.focus();
      else if (nextErrors.slot) slotRef.current?.focus();
      else if (nextErrors.name) nameRef.current?.focus();
      return;
    }

    const lines = [
      `Yth. Tim ${STUDIO.name},`,
      `Saya ${ownerName.trim()} bermaksud menjadwalkan reservasi dengan rincian berikut:`,
      `- Studio: ${branch}`,
      `- Layanan: ${service}`,
      `- Kendaraan: ${vehicle.trim()}`,
      `- Jadwal: ${day}, ${slot}`,
      "Mohon konfirmasi ketersediaan jadwal dan estimasinya. Terima kasih.",
    ];

    setComposedMessage(lines.join("\n"));
    setCopyReservationFeedback("");
    setFormPhase("loading");

    timerRef.current = window.setTimeout(() => {
      setFormPhase("ready");
      announce("Permintaan reservasi siap dikirim via WhatsApp.");
      window.setTimeout(() => waLinkRef.current?.focus(), 20);
    }, 180);
  }

  async function handleCopyReservation() {
    const ok = await copyToClipboard(composedMessage);
    setCopyReservationFeedback(
      ok
        ? "Pesan berhasil disalin. Silakan tempelkan di WhatsApp."
        : "Salin otomatis tidak tersedia. Silakan salin manual."
    );
  }

  const whatsappUrl = `${STUDIO.whatsappBaseUrl}?text=${encodeURIComponent(
    composedMessage
  )}`;

  return (
    <>
      <StudioHeader onFocusReservation={focusReservationField} />

      <div
        id="polite-announcer"
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
      >
        {announcement}
      </div>

      <main id="main-content" tabIndex={-1}>
        <LuxuryHero onFocusReservation={focusReservationField} />

        <section
          className="stats-section"
          aria-label="Ringkasan Prestige Auto Detailer"
        >
          <div className="container">
            <div className="stats-grid">
              {STUDIO_METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="stat-value">{metric.value}</p>
                  <p className="stat-label">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <HeritageSection />

        <TreatmentAtelier
          onPickTreatment={handlePickTreatment}
          onAnnounce={announce}
        />

        <section
          id="studio"
          className="studios-section"
          aria-labelledby="studios-heading"
        >
          <div className="ghost-watermark" aria-hidden="true">
            STUDIOS
          </div>

          <div className="container studios-inner">
            <div className="section-center-head">
              <h2 id="studios-heading">Dua Studio Resmi</h2>
              <p>Hang Lekir, Jakarta Selatan &amp; Alam Sutera, Tangerang.</p>
            </div>

            <div className="studios-grid">
              {STUDIO_BRANCHES.map((item) => (
                <article key={item.id} className="homie-card">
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
                      <span className="homie-card-cat">{item.badge}</span>
                      <h3>{item.name}</h3>
                    </div>
                  </div>

                  <div className="homie-card-body">
                    <p className="studio-meta-line">{item.address}</p>
                    <p className="studio-meta-line">{item.hours}</p>

                    <div className="studio-actions">
                      <button
                        type="button"
                        className="btn btn-dark"
                        onClick={() => handlePickBranch(item)}
                      >
                        Pilih Studio
                      </button>
                      <a
                        href={item.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                      >
                        Google Maps
                      </a>
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => handleCopyBranchAddress(item)}
                      >
                        Salin Alamat
                      </button>
                    </div>

                    <p className="inline-feedback" aria-live="polite">
                      {copiedBranchId === item.id
                        ? `Alamat ${item.name} tersalin.`
                        : copiedBranchId === `err-${item.id}`
                          ? "Salin otomatis tidak tersedia."
                          : ""}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          ref={reservationRef}
          id="reservasi"
          className="reservation-section"
          aria-labelledby="reservation-heading"
        >
          <div className="ghost-watermark" aria-hidden="true">
            RESERVASI
          </div>

          <div className="container reservation-inner">
            <div className="section-center-head">
              <h2 id="reservation-heading">Jadwalkan kunjungan Anda</h2>
              <p>
                Terhubung langsung ke resepsionis resmi {STUDIO.whatsappDisplay}.
              </p>
            </div>

            <div className="reservation-card">
              {formPhase === "idle" && (
                <form
                  id="reservation-form"
                  className="form-grid"
                  noValidate
                  onSubmit={handleSubmit}
                >
                  {errorCount > 0 && (
                    <div
                      id="reservation-error-summary"
                      className="form-alert-error"
                      role="alert"
                    >
                      Mohon lengkapi {errorCount} kolom wajib berikut.
                    </div>
                  )}

                  <div className="field-row-2">
                    <div className="field-group">
                      <label htmlFor="res-branch">Studio</label>
                      <select
                        ref={branchRef}
                        id="res-branch"
                        name="branch"
                        value={branch}
                        onChange={(e) => {
                          setBranch(e.target.value);
                          setErrors((prev) => ({ ...prev, branch: undefined }));
                        }}
                        aria-invalid={errors.branch ? "true" : undefined}
                        aria-describedby="res-branch-error"
                        required
                      >
                        {STUDIO_BRANCHES.map((item) => (
                          <option key={item.id} value={item.name}>
                            {item.name}
                          </option>
                        ))}
                      </select>
                      {errors.branch && (
                        <p id="res-branch-error" className="field-error" role="alert">
                          {errors.branch}
                        </p>
                      )}
                    </div>

                    <div className="field-group">
                      <label htmlFor="res-service">Layanan</label>
                      <select
                        ref={serviceRef}
                        id="res-service"
                        name="service"
                        value={service}
                        onChange={(e) => {
                          setService(e.target.value);
                          setErrors((prev) => ({ ...prev, service: undefined }));
                        }}
                        aria-invalid={errors.service ? "true" : undefined}
                        aria-describedby="res-service-error"
                        required
                      >
                        {RESERVATION_SERVICES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p id="res-service-error" className="field-error" role="alert">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="field-row-2">
                    <div className="field-group">
                      <label htmlFor="res-vehicle">Merek &amp; model mobil</label>
                      <input
                        ref={vehicleRef}
                        type="text"
                        id="res-vehicle"
                        name="vehicle"
                        placeholder="Contoh: Porsche 911 / BMW M4"
                        value={vehicle}
                        onChange={(e) => {
                          setVehicle(e.target.value);
                          setErrors((prev) => ({ ...prev, vehicle: undefined }));
                        }}
                        aria-invalid={errors.vehicle ? "true" : undefined}
                        aria-describedby="res-vehicle-error"
                        required
                      />
                      {errors.vehicle && (
                        <p id="res-vehicle-error" className="field-error" role="alert">
                          {errors.vehicle}
                        </p>
                      )}
                    </div>

                    <div className="field-group">
                      <label htmlFor="res-name">Nama lengkap</label>
                      <input
                        ref={nameRef}
                        type="text"
                        id="res-name"
                        name="name"
                        autoComplete="name"
                        placeholder="Nama Anda"
                        value={ownerName}
                        onChange={(e) => {
                          setOwnerName(e.target.value);
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={errors.name ? "true" : undefined}
                        aria-describedby="res-name-error"
                        required
                      />
                      {errors.name && (
                        <p id="res-name-error" className="field-error" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="field-row-2">
                    <div className="field-group">
                      <label htmlFor="res-day">Hari</label>
                      <select
                        ref={dayRef}
                        id="res-day"
                        name="day"
                        value={day}
                        onChange={(e) => {
                          setDay(e.target.value);
                          setErrors((prev) => ({ ...prev, day: undefined }));
                        }}
                        aria-invalid={errors.day ? "true" : undefined}
                        aria-describedby="res-day-error"
                        required
                      >
                        <option value="">Pilih hari</option>
                        {RESERVATION_DAYS.map((dayName) => (
                          <option key={dayName} value={dayName}>
                            {dayName}
                          </option>
                        ))}
                      </select>
                      {errors.day && (
                        <p id="res-day-error" className="field-error" role="alert">
                          {errors.day}
                        </p>
                      )}
                    </div>

                    <div className="field-group">
                      <label htmlFor="res-slot">Sesi (WIB)</label>
                      <select
                        ref={slotRef}
                        id="res-slot"
                        name="slot"
                        value={slot}
                        onChange={(e) => {
                          setSlot(e.target.value);
                          setErrors((prev) => ({ ...prev, slot: undefined }));
                        }}
                        aria-invalid={errors.slot ? "true" : undefined}
                        aria-describedby="res-slot-error"
                        required
                      >
                        <option value="">Pilih sesi</option>
                        {RESERVATION_SLOTS.map((slotLabel) => (
                          <option key={slotLabel} value={slotLabel}>
                            {slotLabel}
                          </option>
                        ))}
                      </select>
                      {errors.slot && (
                        <p id="res-slot-error" className="field-error" role="alert">
                          {errors.slot}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-dark btn-full"
                    id="reservation-submit"
                  >
                    Lanjutkan Reservasi
                  </button>
                </form>
              )}

              {formPhase === "loading" && (
                <div
                  id="reservation-loading"
                  className="booking-state-box"
                  aria-live="polite"
                  aria-busy="true"
                >
                  <p>Menyusun pesan reservasi ke {STUDIO.whatsappDisplay}...</p>
                </div>
              )}

              {formPhase === "ready" && (
                <div id="reservation-result" aria-live="polite">
                  <pre id="reservation-preview-text" className="message-preview">
                    {composedMessage}
                  </pre>
                  <a
                    ref={waLinkRef}
                    id="reservation-wa-link"
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark btn-full"
                  >
                    Kirim Permintaan via WhatsApp
                  </a>
                  <div className="result-secondary-row">
                    <button
                      type="button"
                      className="btn btn-outline"
                      id="copy-reservation-btn"
                      onClick={handleCopyReservation}
                    >
                      Salin Pesan
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      id="edit-reservation-btn"
                      onClick={() => {
                        setFormPhase("idle");
                        window.setTimeout(() => nameRef.current?.focus(), 20);
                      }}
                    >
                      Ubah Data
                    </button>
                  </div>
                  <p
                    id="copy-reservation-feedback"
                    className="inline-feedback"
                    aria-live="polite"
                  >
                    {copyReservationFeedback}
                  </p>
                </div>
              )}
            </div>

            <p className="direct-contact-line">
              Telepon studio:{" "}
              <a href={STUDIO.landlineHref}>{STUDIO.landlineDisplay}</a> ·
              WhatsApp:{" "}
              <a
                href={STUDIO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {STUDIO.whatsappDisplay}
              </a>
            </p>
          </div>
        </section>
      </main>

      <div className="footer-horizon" aria-hidden="true">
        <img
          src={STUDIO.footerHorizonImage}
          alt=""
          width={1600}
          height={675}
          loading="lazy"
          className="footer-horizon-img"
        />
        <div className="footer-horizon-scrim" />
        <div className="footer-horizon-word">{STUDIO.watermark}</div>
      </div>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-row">
            <div className="footer-brand">
              <span className="brand-emblem-wrap">
                <img
                  src={STUDIO.emblemSrc}
                  alt="Emblem resmi Prestige Auto Detailer"
                  width={60}
                  height={28}
                  loading="lazy"
                  className="brand-emblem"
                />
              </span>
              <span className="brand-name">{STUDIO.name}</span>
            </div>

            <nav className="footer-nav" aria-label="Navigasi footer">
              <a href="#tentang">Tentang</a>
              <a href="#layanan">Layanan</a>
              <a href="#studio">Studio</a>
              <a href="#reservasi" onClick={focusReservationField}>
                Reservasi
              </a>
              <a
                href={STUDIO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube
              </a>
              <a
                href={STUDIO.linktreeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Kanal Resmi
              </a>
            </nav>
          </div>

          <div className="footer-bottom">
            <span>Hang Lekir (Jakarta Selatan) &amp; Alam Sutera (Tangerang)</span>
            <span>
              Pratinjau konsep web P.A.D · Foto kendaraan berupa visual editorial sementara.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
