import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Campus Guide",
  description: "แนะนำเส้นทางและข้อมูลสถานที่ภายในโครงการ Campus Guide",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
