import type { Metadata } from "next";
import Header from "@/components/header";
import Hero from "@/components/hero";
import SelectedWork from "@/components/selected-work";
import IndustryFocus from "@/components/industry-focus";
import VideoSection from "@/components/video-section";
import ServicesOverview from "@/components/services-overview";
import AiShowcase from "@/components/ai-showcase";
import ProcessSteps from "@/components/process-steps";
import WhyUs from "@/components/why-us";
import FaqSection from "@/components/faq-section";
import TrustSignals from "@/components/trust-signals";
import Footer from "@/components/footer";
import WhatsAppLink from "@/components/whatsapp-link";

const title = "Product Video Production for Consumer Brands | FlarePix";
const description =
  "FlarePix produces product demos and ads for consumer brands and ecommerce teams, from product launches and Amazon listings to paid social campaigns.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://www.flarepix.com" },
  openGraph: {
    title,
    description,
    url: "https://www.flarepix.com",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.jpg"],
  },
};

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SelectedWork />
        <ServicesOverview />
        <IndustryFocus />
        <VideoSection />
        <AiShowcase />
        <ProcessSteps />
        <WhyUs />
        <FaqSection />
        <TrustSignals />
      </main>
      <Footer reserveChatSpace />
      <WhatsAppLink placement="floating" />
    </>
  );
}
