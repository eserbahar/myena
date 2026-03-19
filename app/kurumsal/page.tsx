import type { Metadata } from 'next'
import Image from 'next/image'
import styles from './page.module.css'

export const metadata: Metadata = { title: 'Kurumsal' }

export default function KurumsalPage() {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="breadcrumb">Anasayfa <span>›</span> Kurumsal</p>
          <h1>Hakkımızda</h1>
          <p>
            Gayrimenkul alım ve satımı, profesyonel site yönetimi ve konutlarda ihtiyaç duyulan
            teknik destek hizmetlerinde, MYENA olarak her zaman buradayız!
          </p>
        </div>
      </div>

      <section className="section">
        <div className={styles.grid}>
          <div className={styles.images}>
            <div className={`${styles.img} ${styles.tall}`}>
              <Image
                src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80"
                alt="Ofis"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className={styles.img}>
              <Image
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80"
                alt="Gayrimenkul"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className={styles.img}>
              <Image
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80"
                alt="Teknik Destek"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>

          <div className={styles.content}>
            <p className="section-label">Biz Kimiz</p>
            <h2 className="section-title">
              Myena Yönetim ve<br /><strong>Gayrimenkul Hizmetleri</strong>
            </h2>
            <p className={styles.body}>
              Myena Yönetim ve Gayrimenkul Hizmetleri San.ve Tic. A.Ş. olarak; gayrimenkul
              alım-satımı, profesyonel site yönetimi ve teknik destek alanlarında müşterilerimize
              en kaliteli hizmeti sunmak için çalışıyoruz.
            </p>

            <div className={styles.mvGrid}>
              <div className={styles.mvCard}>
                <h4>Misyonumuz</h4>
                <p>
                  Gayrimenkul sektöründe, müşterilerin beklenti ve ihtiyaçlarını olanakları ile
                  buluşturarak, satış ve kiralama öncesi ve sonrası en hızlı ve güvenilir hizmeti
                  sunmaktır.
                </p>
              </div>
              <div className={styles.mvCard}>
                <h4>Vizyonumuz</h4>
                <p>
                  Modern çalışma sistemi ve ilkeleriyle emlak ve site yönetimi sektöründe önemli
                  markalardan biri olmaya gayret göstermekteyiz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
