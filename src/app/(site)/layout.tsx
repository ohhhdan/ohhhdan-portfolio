import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import { SiteBanner } from '@/components/site/SiteBanner';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteBanner />
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
