import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Campus Guide',
  description: 'แนะนำเส้นทางและข้อมูลสถานที่ภายในโครงการ Campus Guide',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className="h-full bg-slate-50 text-slate-900">
      <body className="min-h-full bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  )
}
