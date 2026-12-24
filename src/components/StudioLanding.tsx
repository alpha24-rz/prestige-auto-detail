"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  RESERVATION_DAYS,
  RESERVATION_SERVICES,
  RESERVATION_SLOTS,
  STUDIO,
  STUDIO_BRANCHES,
  type StudioBranch,
} from "@/data/studio";
import { HeritageSection } from "./HeritageSection";
import { LuxuryHero } from "./LuxuryHero";
import { StudioHeader } from "./StudioHeader";
import { TreatmentAtelier } from "./TreatmentAtelier";

interface StudioStatusState {
  state: "checking" | "open" | "closed";
  text: string;
}

interface ReservationErrors {
  branch?: string;
  service?: string;
  vehicle?: string;
  day?: string;
  slot?: string;
  name?: string;
}

function getJakartaNow(): Date {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utcMs + 7 * 3600000);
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
  const [status, setStatus] = useState<StudioStatusState>({
    state: "checking",
    text: "Operasional studio: Senin hingga Sabtu, 09.00 - 18.00 WIB. Minggu tutup.",
  });

  const [branch, setBranch] = useState<string>(STUDIO_BRANCHES[0].name);
  const [service, setService] = useState<string>(RESERVATION_SERVICES[0]);
  const [vehicle, setVehicle] = useState<string>("");
  const [day, setDay] = useState<string>("");
  const [slot, setSlot] = useState<string>("");
  const [ownerName, setOwnerName] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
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
    const wib = getJakartaNow();
    const dayIdx = wib.getDay();
    const nowMin = wib.getHours() * 60 + wib.getMinutes();
    const isWeekdayOrSat = dayIdx >= 1 && dayIdx <= 6;
    const isOpenNow = isWeekdayOrSat && nowMin >= 9 * 60 && nowMin < 18 * 60;

    let text = "Studio sedang tutup. Operasional kembali besok pukul 09.00 WIB.";
    if (isOpenNow) {
      text = "Studio sedang beroperasi (09.00 - 18.00 WIB). Silakan jadwalkan inspeksi kendaraan.";
    } else if (dayIdx === 0) {
      text = "Studio tutup pada hari Minggu. Operasional kembali Senin pukul 09.00 WIB.";
    } else if (isWeekdayOrSat && nowMin < 9 * 60) {
      text = "Studio buka hari ini pukul 09.00 - 18.00 WIB.";
    } else if (dayIdx === 6) {
      text = "Jam operasional hari Sabtu telah berakhir. Buka kembali Senin pukul 09.00 WIB.";
    }

    setStatus({
      state: isOpenNow ? "open" : "closed",
      text,
    });

    if (dayIdx >= 1 && dayIdx <= 6) {
      const names = ["", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
      setDay((prev) => prev || names[dayIdx]);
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
    announce(`Layanan ${chosenService} telah dipilih pada formulir reservasi.`);
  }

  function handlePickBranch(chosenBranch: StudioBranch) {
    setBranch(chosenBranch.name);
    setFormPhase("idle");
    setErrors((prev) => ({ ...prev, branch: undefined }));
    reservationRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      vehicleRef.current?.focus({ preventScroll: true });
    }, 150);
    announce(`Studio ${chosenBranch.name} telah dipilih pada formulir reservasi.`);
  }

  async function handleCopyBranchAddress(chosenBranch: StudioBranch) {
    const ok = await copyToClipboard(chosenBranch.address);
    const msg = ok
      ? `Alamat ${chosenBranch.name} berhasil disalin.`
      : "Salin otomatis tidak tersedia. Silakan salin alamat langsung dari kartu studio.";
    setCopiedBranchId(ok ? chosenBranch.id : `err-${chosenBranch.id}`);
    announce(msg);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: ReservationErrors = {};
    if (!branch.trim()) nextErrors.branch = "Pilih lokasi studio tujuan.";
    if (!service.trim()) nextErrors.service = "Pilih program perawatan.";
    if (vehicle.trim().length < 2) {
      nextErrors.vehicle = "Masukkan merek atau model kendaraan Anda.";
    }
    if (!day.trim()) nextErrors.day = "Pilih hari kunjungan (Senin hingga Sabtu).";
    if (!slot.trim()) nextErrors.slot = "Pilih sesi kedatangan.";
    if (ownerName.trim().length < 2) {
      nextErrors.name = "Masukkan nama lengkap Anda (minimal 2 karakter).";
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
      `Saya ${ownerName.trim()} bermaksud menjadwalkan reservasi inspeksi dan perawatan kendaraan dengan rincian berikut:`,
      `- Studio pilihan: ${branch}`,
      `- Layanan: ${service}`,
      `- Kendaraan: ${vehicle.trim()}`,
      `- Rencana kunjungan: ${day}, ${slot}`,
    ];
    if (notes.trim()) {
      lines.push(`- Catatan: ${notes.trim()}`);
    }
    lines.push("Mohon konfirmasi ketersediaan jadwal serta estimasi pengerjaan. Terima kasih.");

    setComposedMessage(lines.join("\n"));
    setCopyReservationFeedback("");
    setFormPhase("loading");

    timerRef.current = window.setTimeout(() => {
      setFormPhase("ready");
      announce("Permintaan reservasi siap dikirim ke resepsionis studio.");
      window.setTimeout(() => waLinkRef.current?.focus(), 20);
    }, 180);
  }

  async function handleCopyReservation() {
    const ok = await copyToClipboard(composedMessage);
    setCopyReservationFeedback(
      ok
        ? "Teks reservasi berhasil disalin. Silakan tempelkan pada aplikasi WhatsApp."
        : "Peramban tidak mendukung salin otomatis. Silakan pilih dan salin teks di atas secara manual."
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
        <LuxuryHero
          statusState={status.state}
          statusText={status.text}
          onFocusReservation={focusReservationField}
        />

        <TreatmentAtelier
          onPickTreatment={handlePickTreatment}
          onAnnounce={announce}
        />

        <HeritageSection />

        <section
          id="studio"
          className="studios-section on-light"
          aria-labelledby="studios-heading"
        >
          <div className="container">
            <div className="studios-head">
              <div className="motif-line" aria-hidden="true">
                <span className="motif-bar" />
                <span className="motif-label">DUA LOKASI STUDIO RESMI</span>
              </div>
              <h2 id="studios-heading" className="section-heading">
                Kunjungi studio <em>Hang Lekir</em> &amp; Alam Sutera.
              </h2>
              <p className="section-desc">
                Pilih lokasi studio terdekat untuk inspeksi kondisi permukaan cat, konsultasi cakupan pemasangan PPF, atau penjadwalan detailing kendaraan Anda.
              </p>
            </div>

            <div className="studios-grid">
              {STUDIO_BRANCHES.map((item) => (
                <article key={item.id} className="studio-card">
                  <div className="studio-card-media">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      width={item.imageWidth}
                      height={item.imageHeight}
                      loading="lazy"
                      style={{ objectPosition: item.imagePosition }}
                    />
                    <span className="studio-badge">{item.badge}</span>
                  </div>

                  <div className="studio-card-body">
                    <p className="studio-city">{item.city}</p>
                    <h3>{item.name}</h3>
                    <p className="studio-highlight">{item.highlight}</p>

                    <dl className="studio-specs">
                      <div>
                        <dt>Alamat Lengkap</dt>
                        <dd>{item.address}</dd>
                      </div>
                      <div>
                        <dt>Jam Operasional</dt>
                        <dd>
                          {item.hours}. {item.hoursNote}
                        </dd>
                      </div>
                    </dl>

                    <div className="studio-card-actions">
                      <button
                        type="button"
                        className="btn btn-dark"
                        onClick={() => handlePickBranch(item)}
                      >
                        Pilih Studio Ini
                      </button>
                      <a
                        href={item.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-dark"
                      >
                        Buka Google Maps
                      </a>
                      <button
                        type="button"
                        className="btn btn-ghost-dark"
                        onClick={() => handleCopyBranchAddress(item)}
                      >
                        Salin Alamat
                      </button>
                    </div>

                    <p className="inline-feedback" aria-live="polite">
                      {copiedBranchId === item.id
                        ? `Alamat ${item.name} berhasil disalin.`
                        : copiedBranchId === `err-${item.id}`
                          ? "Salin otomatis tidak tersedia. Silakan salin teks alamat di atas."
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
          className="reservation-section on-dark"
          aria-labelledby="reservation-heading"
        >
          <div className="container reservation-grid">
            <div>
              <div className="motif-line" aria-hidden="true">
                <span className="motif-bar motif-bar-dark" />
                <span className="motif-label motif-label-dark">
                  RESERVASI &amp; KONFIRMASI JADWAL
                </span>
              </div>

              <h2 id="reservation-heading" className="section-heading">
                Jadwalkan inspeksi <em>kendaraan</em> Anda.
              </h2>

              <p className="heritage-desc">
                Lengkapi formulir di samping untuk menyusun permintaan jadwal terstruktur langsung ke resepsionis Prestige Auto Detailer. Tim kami akan mengonfirmasi ketersediaan bay serta estimasi pengerjaan.
              </p>

              <dl className="concierge-list">
                <div>
                  <dt>Reservasi WhatsApp Resmi</dt>
                  <dd>
                    <a
                      href={STUDIO.whatsappBaseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {STUDIO.whatsappDisplay}
                    </a>
                    <span className="concierge-sub">
                      Terhubung untuk cabang Hang Lekir dan Alam Sutera
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>Telepon Studio</dt>
                  <dd>
                    <a href={STUDIO.landlineHref}>{STUDIO.landlineDisplay}</a>
                  </dd>
                </div>
                <div>
                  <dt>Kanal Resmi Lainnya</dt>
                  <dd>
                    <a
                      href={STUDIO.linktreeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      linktr.ee/PrestigeAutoDetailer
                    </a>
                    <span className="concierge-sub">
                      Tautan Google Maps cabang &amp; YouTube dokumentasi
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            <aside
              className="reservation-card"
              aria-labelledby="reservation-card-heading"
            >
              <div className="reservation-card-head">
                <h3 id="reservation-card-heading">
                  Formulir reservasi kunjungan studio
                </h3>
                <p>
                  Pilih studio, program perawatan, dan jenis kendaraan untuk mempercepat proses penjadwalan bersama tim resepsionis.
                </p>
              </div>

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
                      Mohon lengkapi {errorCount} kolom wajib berikut sebelum melanjutkan reservasi.
                    </div>
                  )}

                  <div className="field-row-2">
                    <div className="field-group">
                      <label htmlFor="res-branch">Pilih studio</label>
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
                            {item.name} ({item.city})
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
                      <label htmlFor="res-service">Program perawatan</label>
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

                  <div className="field-group">
                    <label htmlFor="res-vehicle">Merek &amp; model kendaraan</label>
                    <input
                      ref={vehicleRef}
                      type="text"
                      id="res-vehicle"
                      name="vehicle"
                      placeholder="Contoh: Porsche 911, Mercedes-Benz E-Class, atau SUV"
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

                  <div className="field-row-2">
                    <div className="field-group">
                      <label htmlFor="res-day">Hari kunjungan</label>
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
                      <label htmlFor="res-slot">Sesi kedatangan (WIB)</label>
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

                  <div className="field-group">
                    <label htmlFor="res-name">Nama lengkap pemilik</label>
                    <input
                      ref={nameRef}
                      type="text"
                      id="res-name"
                      name="name"
                      autoComplete="name"
                      placeholder="Nama lengkap Anda"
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

                  <div className="field-group">
                    <label htmlFor="res-notes">Catatan kondisi cat atau permintaan (opsional)</label>
                    <textarea
                      id="res-notes"
                      name="notes"
                      rows={2}
                      placeholder="Misalnya: unit baru keluar dealer, full body PPF, atau koreksi swirl mark"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                    />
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
                  <p className="state-title">
                    Menyusun permintaan reservasi Anda...
                  </p>
                  <p className="state-desc">
                    Tautan pengiriman ke resepsionis {STUDIO.name} ({STUDIO.whatsappDisplay}) sedang disiapkan.
                  </p>
                </div>
              )}

              {formPhase === "ready" && (
                <div
                  id="reservation-result"
                  aria-live="polite"
                >
                  <p className="state-desc">
                    Permintaan reservasi siap dikirim ke resepsionis studio ({STUDIO.whatsappDisplay}):
                  </p>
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
                      className="btn btn-outline-dark"
                      id="copy-reservation-btn"
                      onClick={handleCopyReservation}
                    >
                      Salin Pesan
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost-dark"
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
            </aside>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <div className="footer-brand-row">
              <img
                src={STUDIO.logoSrc}
                alt="Logo resmi Prestige Auto Detailer"
                width={44}
                height={44}
                loading="lazy"
                className="brand-emblem"
              />
              <div>
                <p className="brand-title">{STUDIO.name}</p>
                <p className="footer-meta">
                  Hang Lekir (Jakarta Selatan) &amp; Alam Sutera (Tangerang).
                </p>
              </div>
            </div>
            <p className="footer-disclaimer">
              Pratinjau halaman web ini disusun khusus untuk {STUDIO.name} menggunakan identitas, lokasi cabang, dan informasi layanan resmi. Foto kendaraan merupakan visual editorial pratinjau yang siap diganti dengan dokumentasi resmi studio saat finalisasi.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Navigasi footer">
            <a href="#layanan">Layanan</a>
            <a href="#tentang">Tentang Kami</a>
            <a href="#studio">Studio</a>
            <a href="#reservasi" onClick={focusReservationField}>
              Reservasi
            </a>
            <a
              href={STUDIO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube Resmi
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
      </footer>
    </>
  );
}

