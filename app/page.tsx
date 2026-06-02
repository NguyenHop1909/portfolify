import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import Features from "@/components/sections/Features";
import Templates from "@/components/sections/Templates";
import PortfolioPreview from "@/components/sections/PortfolioPreview";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Templates />
      <PortfolioPreview />
    </>
  );
}
