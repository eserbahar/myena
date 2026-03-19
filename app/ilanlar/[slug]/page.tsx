import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import styles from './page.module.css'

export const metadata: Metadata = { title: 'İlan Detayı' }

export default function IlanDetayPage({ params }: { params: { slug: string } }) {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="breadcrumb">
            Anasayfa <span>›</span> <Link href="/ilanlar" style={{ color: 'var(--gold)' }}>İlanlar</Link> <span>›</span> Detay
          </p>
          <h1>İlan Detayı</h1>
          <p>Bu ilan hakkında detaylı bilgi almak için bizimle iletişime geçin.</p>
        </div>
      </div>

      <section className="section">
        <div className={styles.grid}>
          <div className={styles.imageCol}>
            <div className={styles.mainImg}>
              <Image
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1000&q=80"
                alt="İlan"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>

          <div className={styles.detailCol}>
            <p className="section-label">Gayrimenkul İlanı</p>
            <h2 className={styles.title}>İlan Başlığı</h2>

            <div className={styles.metaRow}>
              <span className={styles.badge}>Satılık</span>
              <span className={styles.location}>Bursa / Nilüfer</span>
            </div>

            <p className={styles.desc}>
              Bu ilan hakkında detaylı bilgi almak için lütfen aşağıdaki formu doldurun veya
              telefonla bize ulaşın. Ekibimiz en kısa sürede sizinle iletişime geçecektir.
            </p>

            <div className={styles.ctaBox}>
              <Link href="/iletisim" className="btn-primary">Bilgi Al</Link>
              <a href="tel:908505333362" className="btn-outline" style={{ color: 'var(--charcoal)', borderColor: 'var(--border)' }}>
                0850 533 33 62
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
