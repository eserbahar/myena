import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            MY<span>ENA</span>
          </Link>
          <p>
            Myena Yönetim ve Gayrimenkul Hizmetleri San.ve Tic. A.Ş. — Gayrimenkul,
            site yönetimi ve teknik destek alanlarında güvenilir çözüm ortağınız.
          </p>
          <div className={styles.contactLines}>
            <span>Ertuğrul Mh. Barla Cd. No:9A/E Nilüfer/BURSA</span>
            <a href="mailto:info@myena.com.tr">info@myena.com.tr</a>
            <a href="tel:908505333362">0850 533 33 62</a>
          </div>
        </div>

        <div className={styles.col}>
          <h5>Hizmetler</h5>
          <ul>
            <li><Link href="/hizmetler/gayrimenkul">Gayrimenkul Yatırım</Link></li>
            <li><Link href="/hizmetler/site-yonetimi">Site Yönetimi</Link></li>
            <li><Link href="/hizmetler/teknik-destek">Teknik Destek</Link></li>
          </ul>
        </div>

        <div className={styles.col}>
          <h5>Kurumsal</h5>
          <ul>
            <li><Link href="/ilanlar">İlanlar</Link></li>
            <li><Link href="/kurumsal">Hakkımızda</Link></li>
            <li><Link href="/iletisim">Bize Ulaşın</Link></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>Copyright © {new Date().getFullYear()} MYENA | Tüm Hakları Saklıdır.</span>
        <Link href="/kvkk">KVKK Bilgilendirme ve Gizlilik</Link>
      </div>
    </footer>
  )
}
