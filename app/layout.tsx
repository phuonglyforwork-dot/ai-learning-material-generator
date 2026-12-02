
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Learning Material Generator",
  description: "Tạo tài liệu học tập song ngữ Hàn - Việt bằng AI"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
