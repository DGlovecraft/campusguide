import { Breadcrumbs } from '@/components/breadcrumbs'

export const metadata = {
  title: 'เกี่ยวกับฉัน | Campus Guide',
  description: 'ข้อมูลเกี่ยวกับเจ้าของโปรเจกต์ Campus Guide',
}

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-12">
      <Breadcrumbs items={[{ label: 'หน้าแรก', href: '/' }, { label: 'เกี่ยวกับฉัน', current: true }]} />

      <section className="overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-sm">
        <div className="bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-600 px-8 py-10 text-white md:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-100">About me</p>
          <h1 className="mt-3 text-4xl font-black">ข้อมูลส่วนตัว</h1>
        </div>

        <div className="grid gap-8 p-8 md:grid-cols-[220px_1fr] md:p-10">
          <div className="flex h-52 items-center justify-center rounded-[28px] bg-gradient-to-br from-emerald-500 to-teal-700 text-5xl font-black text-white shadow-md">
            ณัฐวุฒิ จันทร์สนิท
          </div>

          <div className="space-y-5 text-base leading-8 text-slate-700">
            <p>
              รหัสนักศึกษา 673450036-4 คณะ สหวิทยาการ สาขา วิทยาการคอมพิวเตอร์และสารสนเทศ

            </p>
            <p>
             สกิลในตอนนี้ พื้นฐาน Python logic โค้ดพื้นฐาน และการทำเกม ด้วยภาษา C
            </p>
          </div>
        </div>

        <div className="grid gap-4 border-t border-slate-200 bg-slate-50 p-8 md:grid-cols-3 md:p-10">
          {[
            ['ความสนใจ','ผมสนใจเกี่ยวกับการลงทุน อาทิเช่นการเทรดฟอเร็ก ค่าเงิน และการลงทุนในหุ้น'],
            ['เป้าหมาย', 'สร้างผลงานที่มีประโยชน์ต่อการเรียนรู้และอาชีพในอนาคต'],
            ['การศึกษา', 'มหาวิทยาลัยขอนแก่นวิทยาเขตหนองคาย / cis /  cs'],
          ].map(([title, content]) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{content}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
