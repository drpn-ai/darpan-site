// Shared chrome for the operational design system. Used by every route.
import type { ReactNode } from 'react'
import { useLocation } from '@tanstack/react-router'
import { LinkedinLogo } from '@phosphor-icons/react'
import { MobileMenu } from '@/components/MobileMenu'
import { FOOTER, MORE, SECTIONS, trailTo, type SitePage, type SiteSection } from '@/data/nav'
import { WALKTHROUGH_HREF } from '@/data/site'

const usePath = () => useLocation().pathname.replace(/(.)\/$/, '$1')

const Chevron = () => (
  <svg viewBox="0 0 10 6" width="9" height="6" aria-hidden>
    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.3" />
  </svg>
)

// Every menu is the same even grid: columns of a caption and two pages.
function Panel({ section }: { section: SiteSection }) {
  return (
    <div className={`vl-menu-panel is-${section.columns.length}`}>
      {section.columns.map((column) => (
        <div key={column.caption}>
          <span className="vl-menu-cap">{column.caption}</span>
          <ul>
            {column.pages.map((page) => (
              <li key={page.href}>
                <a className="vl-menu-item" href={page.href}>
                  <span className="k">{page.label}</span>
                  <span className="p">{page.p}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export function VlHeader() {
  const path = usePath()
  const current = trailTo(path)[0]
  const here = (page: SitePage) => (page === current ? ('true' as const) : undefined)
  return (
    <>
      <header className="vl-header">
        <div className="vl-wrap vl-bar">
          <a className="vl-wordmark" href="/" aria-label="Darpan home">
            Darpan<span className="dot">.</span>
          </a>
          {/* Each label opens its section's own page, and its menu on hover or focus. */}
          <nav className="vl-nav" aria-label="What Darpan does">
            {SECTIONS.map((section) => (
              <div className="vl-menu" key={section.href}>
                <a className="vl-menu-top" href={section.href} aria-current={here(section)}>
                  <span>
                    {section.label}
                    <Chevron />
                  </span>
                </a>
                <Panel section={section} />
              </div>
            ))}
          </nav>
          <nav className="vl-nav" aria-label="About Darpan">
            {MORE.map((page) => (
              <a className="vl-menu-top" key={page.href} href={page.href} aria-current={here(page)}>
                <span>{page.label}</span>
              </a>
            ))}
          </nav>
          <a className="vl-cta is-nav" href={WALKTHROUGH_HREF}>
            Talk to us
          </a>
          <MobileMenu current={current} />
        </div>
      </header>
    </>
  )
}

export function VlFooter() {
  return (
    <footer className="vl-footer">
      <div className="vl-wrap">
        <nav className="vl-foot-cols" aria-label="Footer">
          {FOOTER.map((column) => (
            <div key={column.label}>
              <h2>{column.href ? <a href={column.href}>{column.label}</a> : column.label}</h2>
              <ul>
                {column.pages.map((page) => (
                  <li key={page.href}>
                    <a href={page.href}>{page.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="vl-footer-inner">
          <span>
            © {new Date().getFullYear()} Darpan. Checks for the work between
            your systems.
          </span>
          <div className="vl-footer-links">
            <a
              href="https://www.linkedin.com/company/drpn-ai"
              aria-label="Darpan on LinkedIn"
            >
              <LinkedinLogo size={18} weight="regular" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function VlPage({ children }: { children: ReactNode }) {
  return (
    <main className="vl">
      <VlHeader />
      {children}
      <VlFooter />
    </main>
  )
}
