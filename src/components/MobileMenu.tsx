import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { List, X } from '@phosphor-icons/react'
import { MORE, pagesOf, SECTIONS, type SitePage } from '@/data/nav'
import { WALKTHROUGH_HREF } from '@/data/site'

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

// A section's name opens its page; the button beside it unfolds the pages under
// it, each with its line from the header's menus. The section you are in starts unfolded.
function Section({ page, here, close }: { page: SitePage; here: boolean; close: () => void }) {
  const [open, setOpen] = useState(here)
  const id = `phone-menu-${page.label.toLowerCase()}`
  return (
    <div>
      <div className="vl-phone-top">
        <a href={page.href} className="mobile-menu-link" onClick={close}>
          {page.label}
        </a>
        {page.columns ? (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            aria-label={`${page.label} pages`}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 10 6" width="14" height="9" aria-hidden>
              <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>
          </button>
        ) : null}
      </div>
      {page.columns ? (
        <ul id={id} hidden={!open}>
          {pagesOf(page).map((child) => (
            <li key={child.href}>
              <a href={child.href} onClick={close}>
                <span className="k">{child.label}</span>
                <span className="p">{child.p}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

export function MobileMenu({ current }: { current?: SitePage }) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  // Lock body scroll while open
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  // Focus management + escape + tab trap
  useEffect(() => {
    if (!open) {
      // Return focus on close — only if the active element is inside the menu
      // (avoids stealing focus from a post-navigation target when a link was clicked)
      const activeInsideMenu = dialogRef.current?.contains(document.activeElement)
      if (activeInsideMenu) {
        triggerRef.current?.focus()
      }
      return
    }

    // Focus first focusable element on open
    const dialog = dialogRef.current
    if (!dialog) return
    const focusables = dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    focusables[0]?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab') return
      const list = dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      if (list.length === 0) return
      const first = list[0]
      const last = list[list.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="mobile-menu-trigger"
        aria-expanded={open}
        aria-controls={open ? 'mobile-menu' : undefined}
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={22} weight="regular" aria-hidden /> : <List size={22} weight="regular" aria-hidden />}
      </button>

      {open
        ? createPortal(
            // Portal the dialog to document.body so the header's `backdrop-filter`
            // doesn't trap our `position: fixed` inset inside the 72px-tall header
            // (per CSS spec, backdrop-filter establishes a containing block for
            // fixed-positioned descendants — that collapses this dialog to 0 height).
            <div
              ref={dialogRef}
              id="mobile-menu"
              className="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
            >
              <nav className="mobile-menu-nav" aria-label="Sections">
                {[SECTIONS, MORE].map((pages) => (
                  <div className="vl-phone-menu" key={pages[0].href}>
                    {pages.map((page) => (
                      <Section key={page.href} page={page} here={page === current} close={() => setOpen(false)} />
                    ))}
                  </div>
                ))}
                <a
                  href={WALKTHROUGH_HREF}
                  className="mobile-menu-cta"
                  onClick={() => setOpen(false)}
                >
                  Talk to us
                </a>
              </nav>
            </div>,
            document.body
          )
        : null}
    </>
  )
}
