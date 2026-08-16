import Link from 'next/link'

const adminLinks = [
  { href: '/place-management', label: 'จัดการสถานที่' },
  { href: '/places', label: 'ดูหน้า public' },
  { href: '/', label: 'กลับหน้าแรก' },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="border-b border-slate-800 bg-slate-950 text-white shadow-sm">
        <nav aria-label="เมนูแอดมิน" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-slate-400">Backoffice</p>
            <Link href="/place-management" className="text-lg font-bold text-white">
              Campus Guide Admin
            </Link>
          </div>

          <ul className="flex flex-wrap items-center gap-2 text-sm">
            {adminLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-full border border-slate-700 px-3 py-2 text-slate-200 transition hover:border-emerald-500 hover:text-emerald-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>{children}</main>

      <footer className="border-t border-slate-200 bg-slate-900 py-6 text-center text-sm text-slate-300">
        Admin Panel • Read-only management view
      </footer>
    </div>
  )
}
