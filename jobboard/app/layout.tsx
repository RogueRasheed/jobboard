import type { Metadata } from 'next';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import './globals.css';
import Header from '@/components/Header';
import CustomThemeProvider from '@/app/Providers';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'JobBoard - Find Your Dream Job',
  description: 'Discover thousands of job opportunities from top companies',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CustomThemeProvider>
          <Header />
          <main style={{ minHeight: 'calc(100vh - 64px)' }}>
            {children}
          </main>
          <Footer />
        </CustomThemeProvider>
      </body>
    </html>
  );
}