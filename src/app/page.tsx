import Hero from "@/components/home/Hero";
import SolutionsSection from "@/components/home/SolutionsSection";
import PaymentExperience from "@/components/home/PaymentExperience";
import AnalyticsDashboard from "@/components/home/AnalyticsDashboard";
import HowItWorks from "@/components/home/HowItWorks";
import IndustriesSection from "@/components/home/IndustriesSection";
import Security from "@/components/home/Security";
import WhyClearRupee from "@/components/home/WhyClearRupee";
import AboutPreview from "@/components/home/AboutPreview";
import PaymentEcosystem from "@/components/home/PaymentEcosystem";
import Testimonials from "@/components/home/Testimonials";
import FaqSection from "@/components/home/FaqSection";
import CtaBand from "@/components/home/CtaBand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SolutionsSection />
      <PaymentExperience />
      <AnalyticsDashboard />
      <HowItWorks />
      <IndustriesSection />
      <Security />
      <WhyClearRupee />
      <AboutPreview />
      <PaymentEcosystem />
      <Testimonials />
      <FaqSection />
      <CtaBand />
    </>
  );
}
