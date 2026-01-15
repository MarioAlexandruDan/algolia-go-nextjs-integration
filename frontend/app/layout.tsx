import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import SideMenu from '@/components/layout/SideMenu';
import Header from '@/components/layout/Header';
import 'bootstrap-icons/font/bootstrap-icons.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Shop App - E-commerce Store',
  description: 'Shop for products and movies',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" style={{ height: '100%', overflow: 'hidden' }}>
      <body className={inter.className} style={{ height: '100%', overflow: 'hidden', margin: 0 }}>
        <div className="d-flex" style={{ height: '100vh', overflow: 'hidden' }}>
          <div style={{ width: '250px', flexShrink: 0, height: '100vh', overflowY: 'auto' }}>
            <SideMenu />
          </div>
          <div className="flex-grow-1 d-flex flex-column" style={{ height: '100vh', overflow: 'hidden' }}>
            <Header />
            <main className="main-content flex-grow-1" style={{ overflowY: 'auto', overflowX: 'hidden' }}>
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
