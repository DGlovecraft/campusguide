import Link from "next/link";
import { places } from "@/data/places";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 text-slate-900">
      <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.28em] text-slate-500">เส้นทาง Campus Guide</p>
          <h1 className="text-4xl font-semibold text-slate-900">ยินดีต้อนรับสู่แผนผังสถานที่</h1>
          <p className="max-w-2xl text-base leading-7 text-slate-600">
            หน้าแรกนี้จะแสดงแนะนำโครงการและลิงก์ไปยังรายการสถานที่ รวมถึงรายละเอียดของแต่ละจุดในระบบโดยไม่ต้องใช้ URL ซ้ำซ้อน.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link href="/places" className="rounded-2xl bg-slate-900 px-5 py-4 text-white transition hover:bg-slate-700">
            ดูรายการสถานที่
          </Link>
          <Link href="/about" className="rounded-2xl border border-slate-200 px-5 py-4 text-slate-900 transition hover:bg-slate-50">
            เกี่ยวกับโครงการ
          </Link>
        </div>

        <div className="rounded-2xl bg-slate-50 p-5">
          <p className="text-sm font-medium text-slate-700">ตัวอย่างลิงก์ที่มี:</p>
          <ul className="mt-3 space-y-2 text-slate-600">
            <li>/places — รายการสถานที่</li>
            <li>/places/library — รายละเอียดห้องสมุด</li>
            <li>/places/cafeteria — รายละเอียดโรงอาหาร</li>
            <li>/about — เกี่ยวกับโครงการ</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
