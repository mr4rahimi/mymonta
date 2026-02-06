import "@/app/globals.css";
import { myFont } from "@/app/fonts";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className={`${myFont.className} bg-white text-gray-900 min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
