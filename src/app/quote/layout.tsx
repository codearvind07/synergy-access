import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingContacts from '@/components/FloatingContacts';
import ScrollToTop from '@/components/ScrollToTop';
import GeometricNetworkBackground from '@/components/Common/GeometricNetworkBackground';

export default function QuoteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <GeometricNetworkBackground />
        {children}
      </main>
      <Footer />
      <FloatingContacts />
      <ScrollToTop />
    </div>
  );
}