import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
    title: "نظام إدارة مركز التأهيل",
    description: "ERP لإدارة المستفيدين والخدمات العلاجية والتأهيلية"
};
export default function RootLayout({ children }: {
    children: React.ReactNode;
}) {
    return (<html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>);
}
