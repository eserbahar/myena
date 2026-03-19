import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import FadeUp from '@/components/FadeUp'
import styles from './page.module.css'

export const metadata: Metadata = { title: 'Teknik Destek' }

const services = [
  { title: 'Elektrik', desc: 'Elektrik tesisatı, arıza tespiti ve onarım hizmetleri.' },
  { title: 'Tesisat', desc: 'Su, doğalgaz ve ısıtma sistemleri bakım ve onarımı.' },
  { title: 'Boya & Badana', desc: 'İç ve dış cephe boya, alçı ve sıva işleri.' },
  { title: 'Kapı & Pencere', desc: 'Doğrama, cam, kilit ve menteşe tamir ve değişimi.' },
  { title: 'Zemin & Kaplama', desc: 'Parke, seramik, laminat zemin döşeme ve onarımı.' },
  { title: 'Genel Tadilat', desc: 'Her türlü küçük ve büyük çaplı tamir ve tadilat işleri.' },
]

export default function TeknikDestekPage() {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="breadcrumb">Anasayfa <span>›</span> Hizmetler <span>›</span> Teknik Destek</p>
          <h1>Teknik<br />Destek</h1>
          <p>
            Ev ve ortak alanlarda gereken tüm tamir tadilat işlerine profesyonel kadromuz ile
            hızlı ve efektif çözümler üretiyoruz.
          </p>
        </div>
      </div>

      {/* Split layout */}
      <section className="section">
        <div className={styles.splitGrid}>
          <div className={styles.splitImage}>
            <Image
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80"
              alt="Teknik Destek"
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className={styles.splitContent}>
            <FadeUp><p className="section-label">Hızlı Müdahale</p></FadeUp>
            <FadeUp delay={80}>
              <h2 className="section-title" style={{ marginBottom: 20 }}>
                Profesyonel Ekibimizle<br /><strong>Hızlı Çözüm</strong>
              </h2>
            </FadeUp>
            <FadeUp delay={160}>
              <p className={styles.desc}>
                Ev ve ortak alanlarda gereken tüm tamir tadilat işlerine profesyonel kadromuz ile
                hızlıca müdahale edilmektedir. 7/24 destek hattımız ile talebinizi iletebilir,
                en kısa sürede ekibimizin kapınızda olmasını sağlayabilirsiniz.
              </p>
            </FadeUp>
            <FadeUp delay={240}>
              <Link href="/iletisim" className="btn-primary">Destek Talep Et</Link>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className={`section section-alt`}>
        <FadeUp><p className="section-label">Hizmetlerimiz</p></FadeUp>
        <FadeUp delay={80}>
          <h2 className="section-title">
            Teknik <strong>Uzmanlık Alanlarımız</strong>
          </h2>
        </FadeUp>
        <div className={styles.servicesGrid}>
          {services.map((s, i) => (
            <FadeUp key={s.title} delay={i * 70}>
              <div className={styles.serviceItem}>
                <span className={styles.dot} />
                <div>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>
    </>
  )
}
