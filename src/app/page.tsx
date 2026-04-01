import HeroSection from "@/components/home/HeroSection";
import ConditionTicker from "@/components/home/ConditionTicker";
import StatsGrid from "@/components/home/StatsGrid";
import ConditionFilter from "@/components/home/ConditionFilter";
import AboutDoctorCard from "@/components/home/AboutDoctorCard";
import TestimonialsChat from "@/components/home/TestimonialsChat";
import QuickInfo from "@/components/home/QuickInfo";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <ConditionTicker />
      <StatsGrid />
      <ConditionFilter />
      <AboutDoctorCard />
      <TestimonialsChat />
      <QuickInfo />
      <CTASection />
    </div>
  );
}
