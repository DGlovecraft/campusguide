import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 text-slate-900">
      <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold">เกี่ยวกับโครงการ</h1>
          <p className="text-slate-600 leading-7">
            โครงการนี้ออกแบบมาเพื่อจัดกลุ่มหน้าเว็บและจัดการ Layout โดยใช้ App Router ของ Next.js. โฟลเดอร์ (public) ใช้เป็นกลุ่มจัด Layout เท่านั้น ไม่แสดงใน URL.
          </p>
        </div>
        <div className="space-y-3 rounded-2xl bg-slate-50 p-5">
          <p className="font-medium text-slate-700">โครงสร้าง route ที่ใช้งาน:</p>
          <ul className="list-disc space-y-2 pl-5 text-slate-600">
            <li><strong>/</strong> - หน้าแนะนำ</li>
            <li><strong>/places</strong> - รายการสถานที่</li>
            <li><strong>/places/library</strong> - รายละเอียดห้องสมุด</li>
            <li><strong>/places/cafeteria</strong> - รายละเอียดโรงอาหาร</li>
            <li><strong>/about</strong> - เกี่ยวกับโครงการ</li>
          </ul>
        </div>
        <Link href="/" className="inline-flex rounded-full bg-slate-900 px-5 py-3 text-white transition hover:bg-slate-700">
          กลับหน้าแรก
        </Link>
      </section>
    </div>
  );
}
