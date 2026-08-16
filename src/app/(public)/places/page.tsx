import Link from 'next/link'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { places } from '@/data/places'

export const metadata = {
  title: 'สถานที่ทั้งหมด | Campus Guide',
  description: 'ข้อมูลสถานที่และบริการภายในมหาวิทยาลัย',
}

export default function PlacesPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <Breadcrumbs items={[{ label: 'หน้าแรก', href: '/' }, { label: 'สถานที่', current: true }]} />

      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-700">Explore campus</p>
          <h1 className="mt-2 text-4xl font-black text-slate-900">สถานที่ทั้งหมด</h1>
        </div>
        <Link
          href="/place-management"
          className="inline-flex w-fit rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
        >
          ไปหน้า Admin
        </Link>
      </div>

      <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {places.map((place) => (
          <li key={place.slug}>
            <article className="flex h-full flex-col rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
              <div className="inline-flex w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {place.building}
              </div>
              <h2 className="mt-4 text-2xl font-bold text-slate-900">{place.name}</h2>
              <p className="mt-3 flex-1 text-slate-600">{place.summary}</p>

              <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-sm text-slate-500">
                <span>{place.openHours}</span>
                <Link href={`/places/${place.slug}`} className="font-semibold text-emerald-700 hover:text-emerald-800">
                  ดูรายละเอียด →
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </main>
  )
}