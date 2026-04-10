import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import StoreProvider from '@/store/StoreProvider';
import PageTransition from '@/components/layout/PageTransition';

export const metadata: Metadata = {
  title: 'Tesla | Electric Cars, Solar & Clean Energy',
  description:
    'Tesla is accelerating the world\'s transition to sustainable energy with electric cars, solar and integrated renewable energy solutions.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body className="font-body min-h-screen flex flex-col">
        <StoreProvider>
          <Navbar />
          <div className="flex-1">
            <PageTransition>{children}</PageTransition>
          </div>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
