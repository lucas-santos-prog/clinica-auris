import HomeAboutSection from "@/components/website/sections/home/HomeAboutSection";
import HomeContactSection from "@/components/website/sections/home/HomeContactSection";
import HomeFAQSection from "@/components/website/sections/home/HomeFAQSection";
import HomeGalerySection from "@/components/website/sections/home/HomeGalerySection";
import HomeHeroSection from "@/components/website/sections/home/HomeHeroSection";
import HomeHowItWorkSection from "@/components/website/sections/home/HomeHowItWorkSection";
import HomeProblemsSection from "@/components/website/sections/home/HomeProblemsSection";
import HomeTestimonialsSection from "@/components/website/sections/home/HomeTestimonialsSection";

export default function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <HomeProblemsSection />
      <HomeHowItWorkSection />
      <HomeGalerySection />
      <HomeTestimonialsSection />
      <HomeAboutSection />
      <HomeFAQSection />
      <HomeContactSection />
    </>
  );
}
