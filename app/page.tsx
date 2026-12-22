import BrandIntroduction from "@/components/BrandIntroduction";
import BusinessCategories from "@/components/BusinessCategories";
import BusinessEnquiry from "@/components/BusinessEnquiry";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ProductSection from "@/components/ProductSection";
import TeaExperience from "@/components/TeaExperience";
import WhatsAppButton from "@/components/WhatsAppButton";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <BrandIntroduction />
        <ProductSection />
        <BusinessCategories />
        <WhyChooseUs />
        <TeaExperience />
        <BusinessEnquiry />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
