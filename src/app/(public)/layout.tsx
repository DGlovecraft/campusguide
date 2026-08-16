import Link from 'next/link'

const links = [
  { href: '/', label: 'หน้าแรก' },
  { href: '/places', label: 'สถานที่' },
  { href: '/about', label: 'เกี่ยวกับ' },
]

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen text-slate-900">
      <header className="sticky top-0 z-20 border-b border-emerald-200/80 bg-white/80 backdrop-blur-md">
        <nav aria-label="เมนูหลัก" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-lg font-bold text-white shadow-sm">
              C
            </span>
            <div>
              <div className="text-lg font-bold tracking-tight text-slate-900">Campus Guide</div>
              <div className="text-[10px] font-medium uppercase tracking-[0.24em] text-emerald-700">University Map</div>
            </div>
          </Link>

          <ul className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-white hover:text-emerald-700"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {children}

      <footer className="mt-20 border-t border-slate-200 bg-slate-900 text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm md:flex-row md:items-center md:justify-between">
          <p>Campus Guide • ข้อมูลสถานที่ภายในมหาวิทยาลัย</p>
          <p className="text-slate-400">Designed for campus exploration</p>
        </div>
      </footer>
    </div>
  )
}