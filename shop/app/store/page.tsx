import HeroBannerSlider from "@/components/store/HeroBannerSlider";
import CategoryCarousel from "@/components/store/CategoryCarousel";
import NewestProductsSection from "@/components/store/NewestProductsSection";
import ConfiguratorCTA from "@/components/store/ConfiguratorCTA";
import SpecialOffersSection from "@/components/store/SpecialOffersSection";
import MidBanners from "@/components/store/MidBanners";
import BestSellersSection from "@/components/store/BestSellersSection";
import PopularBrandsSection from "@/components/store/PopularBrandsSection";


export default function StoreHomePage() {
  return (
    <div className="pb-10">
      <HeroBannerSlider />
      <CategoryCarousel />
      <NewestProductsSection />
       <ConfiguratorCTA />
       <SpecialOffersSection />
       <MidBanners />
       <BestSellersSection />
      <PopularBrandsSection />

      <div className="container mx-auto py-10">
        <h1 className="text-2xl font-bold">فروشگاه mymonta</h1>
      </div>
    </div>
  );
}
