import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Workshop Vòng Tay - Gây Quỹ Hỗ Trợ Bão Lũ',
  description: 'Tham gia workshop làm vòng tay handmade và đóng góp vào quỹ hỗ trợ người dân vùng bão lũ. Sự kiện tại quán cà phê TP.HCM, bao gồm nước uống và nguyên vật liệu.',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Toaster position="top-center" richColors />
        <Analytics />
      </body>
    </html>
  )
}
