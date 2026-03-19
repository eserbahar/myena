import type { Metadata } from 'next'
import Link from 'next/link'
import FadeUp from '@/components/FadeUp'
import styles from './page.module.css'

export const metadata: Metadata = { title: 'Site Yönetimi' }

const services = [
  {
    icon: '🔧',
    title: 'Teknik Bakım & Onarım',
    desc: 'Otopark, açık alan ve kapalı tüm ortak alanlarda ihtiyaç duyulan tamir, bakım ve onarımlar ile gerekli tedarik süreçlerinin yürütülmesi.',
  },
  {
    icon: '🧹',
    title: 'Temizlik Hizmetleri',
    desc: 'Bahçe, çocuk oyun alanları, teras, çardak, veranda ve kapalı ortak alanların her türlü temizlik hizmetlerinin yapılması.',
  },
  {
    icon: '📋',
    title: 'İdari Yönetim',
    desc: 'Genel yönetim toplantılarının yapılması, aylık aidatların tahsilat ve kayıt işlemleri, elde edilen gelir ile idari süreçlerin yürütülmesi.',
  },
  {
    icon: '🛡️',
    title: 'Güvenlik Hizmetleri',
    desc: 'Can ve mal güvenliği gereği ihtiyaç duyulan tüm güvenlik önlemleri ve güvenlik personeli temini için güvenlik şirketleri ile idari süreçlerin yürütülmesi.',
  },
  {
    icon: '👷',
    title: 'Personel Temini',
    desc: 'Sitenin ihtiyacı olan temizlik, servis ve günlük hizmetlerin görülebilmesi için personelin temin edilmesi, hakediş işlemleri ve hizmetlerin takibinin yapılması.',
  },
  {
    icon: '⚖️',
    title: 'Hukuki & Danışmanlık',
    desc: 'Site sakinleri ve yönetim arasındaki hukuki süreçlerin yürütülmesi, kat mülkiyeti kanunu kapsamında danışmanlık hizmeti sunulması.',
  },
]

export default function SiteYonetimiPage() {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="breadcrumb">Anasayfa <span>›</span> Hizmetler <span>›</span> Site Yönetimi</p>
          <h1>Profesyonel<br />Site Yönetimi</h1>
          <p>
            Her türlü teknik bakım ve onarım, hukuki ve idari işlemler, güvenlik, temizlik
            ve personel hizmetlerinde MYENA her zaman yanınızda.
          </p>
        </div>
      </div>

      <section className="section">
        <FadeUp><p className="section-label">Hizmet Kapsamı</p></FadeUp>
        <FadeUp delay={80}>
          <h2 className="section-title">
            Yönettiğimiz<br /><strong>Hizmet Alanları</strong>
          </h2>
        </FadeUp>

        <div className={styles.grid}>
          {services.map((s, i) => (
            <FadeUp key={s.title} delay={i * 80}>
              <div className={styles.card}>
                <span className={styles.emoji}>{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className={`section section-alt ${styles.ctaSection}`}>
        <div className={styles.ctaBox}>
          <div>
            <p className="section-label">Başvuru</p>
            <h2 className={styles.ctaTitle}>
              Sitenizi Profesyonel<br /><strong>Ellere Bırakın</strong>
            </h2>
            <p className={styles.ctaDesc}>
              Teknik bakım ve onarım, hukuki ve idari işlemler, güvenlik, temizlik ve personel
              hizmetleri hakkında detaylı bilgi almak için başvuru yapın, biz sizi arayalım.
            </p>
          </div>
          <Link href="/iletisim" className="btn-primary">Başvuru Yap</Link>
        </div>
      </section>
    </>
  )
}
