import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { findPlace, places } from '@/data/places'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return places.map((place) => ({ slug: place.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const place = findPlace(slug)

  if (!place) return { title: 'ไม่พบสถานที่' }

  return {
    title: `${place.name} | Campus Guide`,
    description: place.summary,
  }
}

export default async function PlacePage({ params }: Props) {
  const { slug } = await params
  const place = findPlace(slug)

  if (!place) notFound()

  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <Breadcrumbs items={[{ label: 'หน้าแรก', href: '/' }, { label: 'สถานที่', href: '/places' }, { label: place.name, current: true }]} />

      <article className="overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-sm">
        <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-600 p-8 text-white md:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-100">Campus highlight</p>
          <h1 className="mt-3 text-4xl font-black md:text-5xl">{place.name}</h1>
        </div>

        <div className="p-8 md:p-10">
          <p className="text-lg leading-8 text-slate-600">{place.summary}</p>

          <dl className="mt-8 grid gap-5 rounded-[24px] border border-slate-200 bg-slate-50 p-6 sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-slate-900">อาคาร</dt>
              <dd className="mt-1 text-slate-600">{place.building}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-900">เวลาเปิด</dt>
              <dd className="mt-1 text-slate-600">{place.openHours}</dd>
            </div>
          </dl>

          <h2 className="mt-10 text-2xl font-bold text-slate-900">สิ่งอำนวยความสะดวก</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {place.facilities.map((facility) => (
              <li key={facility} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700">
                {facility}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/places" className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
              กลับไปรายการสถานที่
            </Link>
            <Link href="/" className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
              หน้าแรก
            </Link>
          </div>
        </div>
      </article>
    </main>
  )
}