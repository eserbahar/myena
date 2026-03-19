import Link from 'next/link'
import styles from './not-found.module.css'

export default function NotFound() {
  return (
    <div className={styles.wrap}>
      <p className="section-label">404</p>
      <h1 className={styles.title}>Sayfa Bulunamadı</h1>
      <p className={styles.desc}>Aradığınız sayfa taşınmış veya kaldırılmış olabilir.</p>
      <Link href="/" className="btn-primary">Anasayfaya Dön</Link>
    </div>
  )
}
