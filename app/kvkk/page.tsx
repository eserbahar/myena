import type { Metadata } from 'next'
import styles from './page.module.css'

export const metadata: Metadata = { title: 'KVKK Bilgilendirme ve Gizlilik' }

export default function KVKKPage() {
  return (
    <>
      <div className="page-hero">
        <div className="page-hero-inner">
          <p className="breadcrumb">Anasayfa <span>›</span> KVKK</p>
          <h1>KVKK Bilgilendirme<br />ve Gizlilik</h1>
          <p>Kişisel verilerinizin korunması hakkında aydınlatma metni.</p>
        </div>
      </div>
      <section className="section">
        <div className={styles.prose}>
          <h2>Kişisel Verilerin Korunması Aydınlatma Metni</h2>
          <p>
            Myena Yönetim ve Gayrimenkul Hizmetleri San.ve Tic. A.Ş. olarak kişisel verilerinizin
            güvenliği hususuna azami özen göstermekteyiz. Bu bilinçle, 6698 sayılı Kişisel
            Verilerin Korunması Kanunu ("KVKK") kapsamında veri sorumlusu sıfatıyla kişisel
            verilerinizi aşağıda açıklanan amaçlar ve hukuki sebepler çerçevesinde işlemekteyiz.
          </p>
          <h3>Veri Sorumlusu</h3>
          <p>
            Myena Yönetim ve Gayrimenkul Hizmetleri San.ve Tic. A.Ş.<br />
            Ertuğrul Mh. Barla Cd. No:9A/E Nilüfer/BURSA<br />
            info@myena.com.tr
          </p>
          <h3>İşlenen Kişisel Veriler</h3>
          <p>
            Ad-soyad, telefon numarası, e-posta adresi ve iletişim formunda paylaştığınız
            diğer bilgiler toplanmakta ve işlenmektedir.
          </p>
          <h3>İşleme Amaçları</h3>
          <p>
            Toplanan kişisel veriler; talep ettiğiniz hizmetlerin sunulması, iletişimin
            sağlanması, yasal yükümlülüklerin yerine getirilmesi amaçlarıyla işlenmektedir.
          </p>
          <h3>Haklarınız</h3>
          <p>
            KVKK'nın 11. maddesi kapsamında kişisel verilerinize ilişkin haklarınızı
            info@myena.com.tr adresine yazılı olarak iletebilirsiniz.
          </p>
        </div>
      </section>
    </>
  )
}
