import Link from 'next/link'

const highlights = [
  { label: 'สถานที่', value: '3', desc: 'จุดสำคัญภายในมหาวิทยาลัย' },
  { label: 'บริการ', value: 'Wi‑Fi', desc: 'ใช้ได้ทุกจุดที่สำคัญ' },
  { label: 'เวลาเปิด', value: '24/7', desc: 'สำหรับบริเวณที่รองรับตลอดวัน' },
]

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <section className="overflow-hidden rounded-[32px] border border-emerald-100 bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-600 p-8 text-white shadow-[0_24px_60px_rgba(15,118,110,0.2)] md:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-emerald-100">Campus Guide</p>
            <h1 className="mt-4 max-w-xl text-4xl font-black leading-tight md:text-5xl">
              ค้นหาสถานที่สำคัญในมหาวิทยาลัยได้ง่ายขึ้น
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-emerald-50/90 md:text-lg">
              เรียนรู้ข้อมูลของห้องสมุด โรงอาหาร และพื้นที่สำคัญต่าง ๆ พร้อมรายละเอียดความสะดวกสบายสำหรับนักศึกษาและบุคลากร
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/places" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-800 shadow-sm transition hover:bg-emerald-50">
                ดูรายการสถานที่
              </Link>
              <Link href="/about" className="rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15">
                เกี่ยวกับฉัน
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
            <div className="rounded-2xl bg-white p-5 text-slate-800 shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Quick view</p>
              <div className="mt-5 space-y-4">
                <div>
                  <p className="text-sm text-slate-500">สถานที่แนะนำ</p>
                  <p className="mt-1 text-2xl font-bold text-slate-900">ห้องสมุดกลาง</p>
                </div>
                <div className="rounded-2xl bg-emerald-50 p-4">
                  <p className="text-sm font-medium text-emerald-700">เปิดเวลา</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">08:00–20:00</p>
                </div>
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>Wi-Fi</span>
                  <span>ห้องประชุม</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        {highlights.map((item) => (
          <div key={item.label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">{item.label}</p>
            <p className="mt-3 text-3xl font-black text-slate-900">{item.value}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.desc}</p>
          </div>
        ))}
      </section>
    </main>
  )
}
