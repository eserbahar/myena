import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Doğru Zamanda Doğru Yerde | MYENA',
    template: '%s | MYENA',
  },
  description:
    'Gayrimenkul alım ve satımı, profesyonel site yönetimi ve konutlarda ihtiyaç duyulan teknik destek hizmetlerinde, MYENA olarak her zaman buradayız!',
  keywords: ['gayrimenkul', 'site yönetimi', 'teknik destek', 'bursa', 'myena'],
  metadataBase: new URL('https://myena.com.tr'),
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://myena.com.tr',
    siteName: 'MYENA',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
