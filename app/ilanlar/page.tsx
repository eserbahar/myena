import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import styles from './page.module.css'

export const metadata: Metadata = { title: 'İlanlar' }

// In a real app this would come from a CMS / API
const listings = [
  {
    id: 1,
    slug: 'istanbul-silivri-balabanda-satilik-arsa-i459298',
    title: 'İSTANBUL SİLİVRİ BALABANDA SATILIK ARSA',
    type: 'Satılık',
    category: 'Arsa',
    location: 'İstanbul / Silivri',
    img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80',
  },
  {
    id: 2,
    slug: 'prestij-hayat-uludag-manzarali-31-kiralik-daire-i459297',
    title: 'PRESTİJ HAYAT (ULUDAĞ MANZARALI) 3+1 KİRALIK DAİRE',
    type: 'Kiralık',
    category: 'Daire',
    location: 'Bursa / Nilüfer',
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80',
  },
  {
    id: 3,
    slug: 'yb-yapi-shu09-balkan-projesinde-31-kose-tip-satilik-daire-i459296',
    title: 'YB YAPI SHU09 BALKAN PROJESİNDE 3+1 KÖŞE TİP SATILIK DAİRE',
    type: 'Satılık',
    category: 'Daire',
    location: 'Bursa / Nilüfer',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80',
  },
  {
    id: 4,
    slug: 'yb-yapi-shu08-altinsehir-projesinde-31-kose-tip-satilik-daire-i459295',
    title: 'YB YAPI SHU08 ALTINŞEHİR PROJESİNDE 3+1 KÖŞE TİP SATILIK DAİRE',
    type: 'Satılık',
    category: 'Daire',
    location: 'Bursa / Nilüfer',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80',
  },
  {
    id: 5,
    slug: 'bursa-osmangazi-satilik-daire',
    title: 'OSMANGAZI MERKEZİ KONUMDA 2+1 SATILIK DAİRE',
    type: 'Satılık',
    category: 'Daire',
    location: 'Bursa / Osmangazi',
    img: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80',
  },
  {
    id: 6,
    slug: 'bursa-mudanya-satilik-villa',
    title: 'MUDANYA DENİZ MANZARALI SATILIK MÜSTAKİL VİLLA',
    type: 'Satılık',
    category: 'Villa',
    location: 'Bursa / Mudanya',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80',
  },
]

export default function IlanlarPage() {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="breadcrumb">Anasayfa <span>›</span> İlanlar</p>
          <h1>Güncel<br />İlanlar</h1>
          <p>Konut, ticari alan ve arazi portföyümüzü inceleyin.</p>
        </div>
      </div>

      <section className="section">
        {/* Filter bar */}
        <div className={styles.filterBar}>
          <span className={`${styles.filter} ${styles.active}`}>Tümü</span>
          <span className={styles.filter}>Satılık</span>
          <span className={styles.filter}>Kiralık</span>
          <span className={styles.filter}>Daire</span>
          <span className={styles.filter}>Arsa</span>
          <span className={styles.filter}>Villa</span>
        </div>

        <div className={styles.grid}>
          {listings.map((l) => (
            <Link key={l.id} href={`/ilanlar/${l.slug}`} className={styles.card}>
              <div className={styles.imgWrap}>
                <Image src={l.img} alt={l.title} fill style={{ objectFit: 'cover' }} />
                <span className={`${styles.badge} ${l.type === 'Satılık' ? styles.badgeSatilik : styles.badgeKiralik}`}>
                  {l.type}
                </span>
                <span className={styles.category}>{l.category}</span>
              </div>
              <div className={styles.body}>
                <h3>{l.title}</h3>
                <span className={styles.location}>
                  <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <circle cx="12" cy="11" r="3" />
                  </svg>
                  {l.location}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
