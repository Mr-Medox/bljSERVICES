import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import AnalyticsTracker from "@/components/AnalyticsTracker";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AnalyticsTracker />
      <Navbar />
      <main className="min-h-screen flex flex-col overflow-x-clip">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
