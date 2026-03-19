import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import FadeUp from '@/components/FadeUp'
import styles from './page.module.css'

export const metadata: Metadata = { title: 'Gayrimenkul Yatırım' }

const features = [
  {
    title: 'Konut Yatırımı',
    desc: 'Daire, villa ve müstakil ev alım-satımında müşterilerimizin beklenti ve bütçesine uygun en iyi fırsatları sunuyoruz.',
  },
  {
    title: 'Ticari Gayrimenkul',
    desc: 'Ofis, dükkan ve depo gibi ticari mülklerin alım-satım ve kiralama süreçlerinde profesyonel danışmanlık.',
  },
  {
    title: 'Arsa & Arazi',
    desc: 'İmar durumu, değer analizi ve yatırım potansiyeli değerlendirmesiyle arsa ve arazi yatırımlarında rehberlik.',
  },
  {
    title: 'Yatırım Danışmanlığı',
    desc: 'Piyasa analizleri ve trend raporlarıyla doğru zamanda doğru yatırım kararı almanızı sağlıyoruz.',
  },
]

export default function GayrimenkulPage() {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="breadcrumb">Anasayfa <span>›</span> Gayrimenkul</p>
          <h1>Gayrimenkul<br />Yatırım</h1>
          <p>
            Müşterilerin beklenti ve ihtiyaçlarını olanakları ile buluşturarak, satış ve kiralama
            süreçlerine aracı olmak için profesyonel ekibimizle yanınızdayız.
          </p>
        </div>
      </div>

      {/* Features */}
      <section className="section">
        <FadeUp><p className="section-label">Hizmet Detayı</p></FadeUp>
        <FadeUp delay={80}>
          <h2 className="section-title">
            Gayrimenkul <strong>Hizmetlerimiz</strong>
          </h2>
        </FadeUp>
        <div className={styles.featuresGrid}>
          {features.map((f, i) => (
            <FadeUp key={f.title} delay={i * 90}>
              <div className={styles.featureCard}>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Investment Pool CTA */}
      <section className={`section ${styles.ctaSection}`}>
        <div className={styles.ctaInner}>
          <div className={styles.ctaText}>
            <p className="section-label">Yatırım Havuzu</p>
            <h2 className="section-title" style={{ color: 'var(--white)', marginBottom: 16 }}>
              MYENA Gayrimenkul<br /><strong>Yatırım Havuzu</strong>
            </h2>
            <p className={styles.ctaDesc}>
              Konut, ticari alan ve arazi yatırım fırsatlarından yararlanmak için yatırım havuzuna
              kayıt olun. Yeni fırsatlardan ilk sizi haberdar edelim.
            </p>
            <Link href="/iletisim" className="btn-primary">Yatırım Havuzuna Kayıt Ol</Link>
          </div>
          <div className={styles.ctaImage}>
            <Image
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
              alt="Yatırım"
              fill
              style={{ objectFit: 'cover', opacity: 0.4 }}
            />
          </div>
        </div>
      </section>
    </>
  )
}
