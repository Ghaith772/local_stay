"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { AccountActions } from "@/components/AccountActions";
import { NavigationLinks } from "@/components/NavigationLinks";
import { categoryLinks, companyLinks } from "@/lib/nav";

/** Native dialog provides focus containment, Escape, and focus restoration. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const titleId = useId();
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    if (!open) return;
    document.body.classList.add("mobile-menu-open");
    const closeOnDesktop = () => {
      if (!toggleRef.current?.getClientRects().length) dialogRef.current?.close();
    };
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      document.body.classList.remove("mobile-menu-open");
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [open]);

  function openMenu() {
    dialogRef.current?.showModal();
    setOpen(true);
  }

  function closeFromBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) close();
  }

  function containKeyboardFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not(:disabled), [tabindex='0']"))
      .filter((element) => element.getClientRects().length > 0);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  return (
    <div className="mobile-menu-root">
      <button
        ref={toggleRef}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="dialog"
        aria-label="فتح القائمة"
        onClick={openMenu}
      >
        <span className="menu-toggle-label">القائمة</span>
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M8 12h12M4 17h16" />
        </svg>
      </button>

      <dialog
        ref={dialogRef}
        id={panelId}
        className="mobile-menu"
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={closeFromBackdrop}
        onKeyDown={containKeyboardFocus}
      >
        <div className="mobile-menu-heading">
          <div>
            <p className="mobile-menu-eyebrow">Local Stay</p>
            <h2 id={titleId}>اكتشف إقامتك</h2>
          </div>
          <button type="button" className="menu-close" aria-label="إغلاق القائمة" onClick={close} autoFocus>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
        <nav className="mobile-nav" aria-label="القائمة الرئيسية للهاتف">
          <p className="mobile-nav-label">اختر مساحتك</p>
          <NavigationLinks items={categoryLinks} className="mobile-category-links" onNavigate={close} />
          <p className="mobile-nav-label mobile-nav-divider">عن المنصة</p>
          <NavigationLinks items={companyLinks} className="mobile-company-links" onNavigate={close} />
        </nav>
        <div className="mobile-account">
          <p className="mobile-nav-label">حسابك في Local Stay</p>
          {open ? <AccountActions variant="menu" onNavigate={close} /> : null}
        </div>
      </dialog>
    </div>
  );
}
