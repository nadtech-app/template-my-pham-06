import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/sites/nadbeauty/Header';
import Footer from '@/components/sites/nadbeauty/Footer';
export const metadata: Metadata = { title: 'NAD Beauty Cosmetic', description: 'Mỹ phẩm IMAGE Skincare chính hãng' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700&display=swap" rel="stylesheet"/></head><body suppressHydrationWarning><Header/><main>{children}</main><Footer/></body></html>;
}
