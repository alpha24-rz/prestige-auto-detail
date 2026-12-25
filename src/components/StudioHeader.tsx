"use client";

import { useEffect, useRef, useState } from "react";
import { STUDIO } from "@/data/studio";

interface StudioHeaderProps {
  onFocusReservation?: () => void;
}

export function StudioHeader({ onFocusReservation }: StudioHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function openMenu() {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    setMenuOpen(true);
    closeBtnRef.current?.focus();
  }

  function closeMenu(returnFocus: boolean) {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setMenuOpen(false);
    if (returnFocus) {
      openBtnRef.current?.focus();
    }
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Langsung ke isi utama
      </a>

      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container header-inner">
          <a
            href="#top"
            className="brand-link"
            aria-label="Prestige Auto Detailer, kembali ke atas"
          >
            <span className="brand-emblem-wrap">
              <img
                src={STUDIO.emblemSrc}
                alt="Emblem resmi Prestige Auto Detailer"
                width={68}
                height={32}
                className="brand-emblem"
              />
            </span>
            <span className="brand-name">{STUDIO.name}</span>
          </a>

          <nav className="desktop-nav" aria-label="Navigasi utama">
            <a href="#tentang" className="nav-link">
              Tentang
            </a>
            <a href="#layanan" className="nav-link">
              Layanan
            </a>
            <a href="#studio" className="nav-link">
              Studio
            </a>
          </nav>

          <div className="desktop-cta-wrap">
            <a
              href="#reservasi"
              className={`btn-kinetic${scrolled ? "" : " btn-kinetic-header-light"}`}
              onClick={() => onFocusReservation?.()}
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

          <button
            ref={openBtnRef}
            type="button"
            className="menu-trigger"
            id="mobile-menu-open"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-dialog"
            onClick={openMenu}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 5.5H17M3 10H17M3 14.5H17"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
            <span>Menu</span>
          </button>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-menu-dialog"
        className="mobile-dialog"
        aria-labelledby="mobile-menu-title"
        onCancel={(event) => {
          event.preventDefault();
          closeMenu(true);
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeMenu(true);
          }
        }}
      >
        <div className="mobile-dialog-panel">
          <div className="mobile-dialog-head">
            <div className="brand-link">
              <span className="brand-emblem-wrap">
                <img
                  src={STUDIO.emblemSrc}
                  alt=""
                  width={60}
                  height={28}
                  className="brand-emblem"
                />
              </span>
              <span id="mobile-menu-title" className="brand-name">
                {STUDIO.name}
              </span>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              className="dialog-close"
              id="mobile-menu-close"
              aria-label="Tutup menu navigasi"
              onClick={() => closeMenu(true)}
            >
              Tutup
            </button>
          </div>

          <nav className="mobile-nav-list" aria-label="Navigasi mobile">
            <a
              href="#tentang"
              className="mobile-nav-link"
              onClick={() => closeMenu(false)}
            >
              Tentang
            </a>
            <a
              href="#layanan"
              className="mobile-nav-link"
              onClick={() => closeMenu(false)}
            >
              Layanan
            </a>
            <a
              href="#studio"
              className="mobile-nav-link"
              onClick={() => closeMenu(false)}
            >
              Studio
            </a>
            <a
              href="#reservasi"
              className="mobile-nav-link"
              onClick={() => {
                closeMenu(false);
                onFocusReservation?.();
              }}
            >
              Reservasi
            </a>
          </nav>

          <div className="mobile-dialog-foot">
            <a
              href="#reservasi"
              className="btn btn-dark btn-full"
              onClick={() => {
                closeMenu(false);
                onFocusReservation?.();
              }}
            >
              Reservasi Studio
            </a>
            <p>Hang Lekir &amp; Alam Sutera · Senin - Sabtu, 09.00 - 18.00 WIB.</p>
          </div>
        </div>
      </dialog>
    </>
  );
}
