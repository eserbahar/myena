'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import styles from './Navbar.module.css'

const links = [
  { href: '/hizmetler/gayrimenkul', label: 'Gayrimenkul' },
  { href: '/hizmetler/site-yonetimi', label: 'Site Yönetimi' },
  { href: '/hizmetler/teknik-destek', label: 'Teknik Destek' },
  { href: '/ilanlar', label: 'İlanlar' },
  { href: '/kurumsal', label: 'Kurumsal' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div className={styles.topbar}>
        <a href="tel:908505333362">0850 533 33 62</a>
        &nbsp;|&nbsp;
        <a href="mailto:info@myena.com.tr">info@myena.com.tr</a>
        &nbsp;|&nbsp;
        Ertuğrul Mh. Barla Cd. No:9A/E Nilüfer/BURSA
      </div>

      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <Link href="/" className={styles.logo}>
          MY<span>ENA</span>
        </Link>

        <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={pathname === l.href ? styles.active : ''}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/iletisim" className={styles.cta} onClick={() => setMenuOpen(false)}>
              Bize Ulaşın
            </Link>
          </li>
        </ul>

        <button
          className={styles.burger}
          aria-label="Menü"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
    </>
  )
}
