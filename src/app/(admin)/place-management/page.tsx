import Link from 'next/link'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { places } from '@/data/places'

export const metadata = {
  title: 'Place Management | Campus Guide',
  description: 'รายการสถานที่ทั้งหมดสำหรับจัดการในระบบแอดมิน',
}

export default function PlaceManagementPage() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12">
      <Breadcrumbs items={[{ label: 'หน้าแรก', href: '/' }, { label: 'จัดการสถานที่', current: true }]} />

      <section className="rounded-[30px] border border-slate-200 bg-white p-8 shadow-sm md:p-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Admin Overview</p>
            <h1 className="mt-2 text-4xl font-black text-slate-900">รายการสถานที่ทั้งหมด</h1>
          </div>
          <span className="inline-flex w-fit rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">
            {places.length} สถานที่
          </span>
        </div>

        <div className="mt-8 overflow-hidden rounded-[24px] border border-slate-200">
          <table className="min-w-full divide-y divide-slate-200 text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-slate-600">ชื่อสถานที่</th>
                <th className="px-4 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-slate-600">สถานที่ตั้ง</th>
                <th className="px-4 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-slate-600">เวลาเปิด</th>
                <th className="px-4 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-slate-600">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {places.map((place) => (
                <tr key={place.slug}>
                  <td className="px-4 py-4">
                    <div>
                      <p className="font-bold text-slate-900">{place.name}</p>
                      <p className="text-sm text-slate-500">/{place.slug}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-slate-600">{place.building}</td>
                  <td className="px-4 py-4 text-slate-600">{place.openHours}</td>
                  <td className="px-4 py-4">
                    <Link href={`/places/${place.slug}`} className="font-semibold text-emerald-700 hover:text-emerald-800">
                      ดูหน้า public
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}
