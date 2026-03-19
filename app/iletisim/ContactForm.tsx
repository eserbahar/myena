'use client'

import { useState } from 'react'
import styles from './ContactForm.module.css'

export default function ContactForm() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSent(true)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3 className={styles.title}>MYENA İletişim Formu</h3>
      <p className={styles.sub}>
        Gayrimenkul yatırımı, profesyonel site yönetimi ya da teknik destek talepleriniz için
        formu doldurun, biz sizi arayalım.
      </p>

      {sent ? (
        <div className={styles.success}>
          ✓ Talebiniz alındı. En kısa sürede sizi arayacağız.
        </div>
      ) : (
        <>
          <div className={styles.row}>
            <div className={styles.group}>
              <label>Ad Soyad</label>
              <input type="text" placeholder="Adınızı giriniz" required />
            </div>
            <div className={styles.group}>
              <label>Telefon</label>
              <input type="tel" placeholder="05xx xxx xx xx" required />
            </div>
          </div>

          <div className={styles.group}>
            <label>E-Posta</label>
            <input type="email" placeholder="ornek@mail.com" />
          </div>

          <div className={styles.group}>
            <label>Konu</label>
            <select required>
              <option value="">Seçiniz...</option>
              <option>Gayrimenkul Yatırımı</option>
              <option>Site Yönetimi Başvurusu</option>
              <option>Teknik Destek Talebi</option>
              <option>Genel Bilgi</option>
            </select>
          </div>

          <div className={styles.group}>
            <label>Mesajınız</label>
            <textarea placeholder="Talebinizi kısaca açıklayınız..." />
          </div>

          <button type="submit" className={styles.submit}>
            Talep Gönder
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}
    </form>
  )
}
