import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import FadeUp from '@/components/FadeUp'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Doğru Zamanda Doğru Yerde | MYENA',
}

const listings = [
  {
    id: 1,
    slug: 'istanbul-silivri-balabanda-satilik-arsa',
    title: 'İSTANBUL SİLİVRİ BALABANDA SATILIK ARSA',
    type: 'Satılık',
    location: 'İstanbul / Silivri',
    img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80',
  },
  {
    id: 2,
    slug: 'prestij-hayat-kiralik-daire',
    title: 'PRESTİJ HAYAT (ULUDAĞ MANZARALI) 3+1 KİRALIK DAİRE',
    type: 'Kiralık',
    location: 'Bursa',
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80',
  },
  {
    id: 3,
    slug: 'shu09-balkan-projesi-satilik-daire',
    title: 'YB YAPI SHU09 BALKAN PROJESİNDE 3+1 KÖŞE TİP SATILIK DAİRE',
    type: 'Satılık',
    location: 'Bursa',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80',
  },
  {
    id: 4,
    slug: 'shu08-altinsehir-projesi-satilik-daire',
    title: 'YB YAPI SHU08 ALTINŞEHİR PROJESİNDE 3+1 KÖŞE TİP SATILIK DAİRE',
    type: 'Satılık',
    location: 'Bursa',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80',
  },
]

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.heroEyebrow}>Gayrimenkul · Site Yönetimi · Teknik Destek</p>
          <h1 className={styles.heroTitle}>
            Doğru Zamanda<br />
            <em>Doğru Yerde</em>
          </h1>
          <p className={styles.heroSubtitle}>Doğru Adımlar Kazandırır</p>
          <div className={styles.heroActions}>
            <Link href="/ilanlar" className="btn-primary">
              İlanları Keşfet
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link href="/iletisim" className="btn-outline">Bize Ulaşın</Link>
          </div>
        </div>

        <div className={styles.heroImage}>
          <Image
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80"
            alt="Gayrimenkul"
            fill
            priority
            style={{ objectFit: 'cover', opacity: 0.7 }}
          />
        </div>

        <div className={styles.statBar}>
          {[
            { num: '500+', label: 'Tamamlanan İşlem' },
            { num: '12+', label: 'Yıllık Deneyim' },
            { num: '3', label: 'Hizmet Alanı' },
            { num: '%98', label: 'Müşteri Memnuniyeti' },
          ].map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statNum}>{s.num}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section">
        <FadeUp><p className="section-label">Hizmetlerimiz</p></FadeUp>
        <FadeUp delay={80}>
          <h2 className="section-title">
            Her İhtiyacınız İçin<br /><strong>Profesyonel Çözümler</strong>
          </h2>
        </FadeUp>
        <div className={styles.servicesGrid}>
          {[
            {
              num: '01',
              href: '/hizmetler/gayrimenkul',
              title: 'Gayrimenkul Yatırım',
              desc: 'Müşterilerin beklenti ve ihtiyaçlarını olanakları ile buluşturarak, satış ve kiralama süreçlerine aracı olmak için profesyonel ekibimizle yanınızdayız.',
              icon: (
                <svg className={styles.serviceIcon} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                </svg>
              ),
            },
            {
              num: '02',
              href: '/hizmetler/site-yonetimi',
              title: 'Site Yönetimi',
              desc: 'Profesyonel site yönetimi; her türlü teknik bakım ve onarım, hukuki ve idari işlemler, güvenlik, temizlik ve personel hizmetleri.',
              icon: (
                <svg className={styles.serviceIcon} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                </svg>
              ),
            },
            {
              num: '03',
              href: '/hizmetler/teknik-destek',
              title: 'Teknik Destek',
              desc: 'Ev ve ortak alanlarda gereken tüm tamir tadilat işlerine profesyonel kadromuz ile hızlıca müdahale edilmektedir.',
              icon: (
                <svg className={styles.serviceIcon} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
                </svg>
              ),
            },
          ].map((s, i) => (
            <FadeUp key={s.num} delay={i * 100} className={styles.serviceCard}>
              <span className={styles.serviceNumber}>{s.num}</span>
              {s.icon}
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <Link href={s.href} className={styles.serviceLink}>
                Detaylar
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── LISTINGS ── */}
      <section className="section section-alt">
        <div className={styles.listingsHeader}>
          <div>
            <p className="section-label">Portföy</p>
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              Güncel <strong>İlanlar</strong>
            </h2>
          </div>
          <Link href="/ilanlar" className={styles.viewAll}>Tüm İlanlar →</Link>
        </div>
        <div className={styles.listingsGrid}>
          {listings.map((l) => (
            <Link key={l.id} href={`/ilanlar/${l.slug}`} className={styles.listingCard}>
              <div className={styles.listingImg}>
                <Image src={l.img} alt={l.title} fill style={{ objectFit: 'cover' }} />
                <span className={`${styles.badge} ${l.type === 'Satılık' ? styles.badgeSatilik : styles.badgeKiralik}`}>
                  {l.type}
                </span>
              </div>
              <div className={styles.listingBody}>
                <h4>{l.title}</h4>
                <span className={styles.listingLocation}>{l.location}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── CTA PANELS ── */}
      <div className={styles.ctaGrid}>
        <div className={styles.ctaDark}>
          <p className="section-label">Yatırım Havuzu</p>
          <h2>MYENA Gayrimenkul<br />Yatırım Havuzu</h2>
          <p>Konut, ticari alan ve arazi yatırım fırsatlarından yararlanmak için yatırım havuzuna kayıt olun. Her fırsattan ilk sizi haberdar edelim.</p>
          <Link href="/iletisim" className="btn-primary">Kayıt Ol</Link>
          <span className={styles.ctaDeco}>M</span>
        </div>
        <div className={styles.ctaGold}>
          <p className="section-label" style={{ color: 'rgba(255,255,255,0.65)' }}>Hizmetlerimiz</p>
          <h2>Profesyonel Site Yönetimi ile Rahatlık ve Huzur</h2>
          <p>Her türlü teknik bakım ve onarım, hukuki ve idari işlemler, güvenlik, temizlik ve personel hizmetlerinde MYENA her zaman yanınızda.</p>
          <Link href="/hizmetler/site-yonetimi" className="btn-dark">Başvuru Yap</Link>
          <span className={styles.ctaDeco}>Y</span>
        </div>
      </div>
    </>
  )
}
