import Banner from "@/components/ui/Banner";
import DailyEssentials from "@/components/ui/DailyEssential";
import FeatureSection from "@/components/ui/FeaturesSection";
import FlashSaleSection from "@/components/ui/FlashSaleSection";
import Footer from "@/components/ui/Footer";
import ProductCard from "@/components/ui/ProductCard";
import TopCategories from "@/components/ui/TopCategories";
import TopElectronicsBrands from "@/components/ui/TopElectronicsBrands";
import WhyChooseUs from "@/components/ui/WhyChooseUs";
// import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Banner></Banner>
      <div className="mt-10">
      <TopCategories></TopCategories>
      </div>
      <FeatureSection></FeatureSection>
      <TopElectronicsBrands></TopElectronicsBrands>
      <FlashSaleSection></FlashSaleSection>
      <DailyEssentials></DailyEssentials>
      
      <WhyChooseUs></WhyChooseUs>
      <Footer></Footer>
    </div>
  );
}
