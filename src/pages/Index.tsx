import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeatureSection } from "@/components/FeatureSection";
import { NewArrivals } from "@/components/NewArrivals";
import { ShopByCategory } from "@/components/ShopByCategory";
import { SpecialOffers } from "@/components/SpecialOffers";
import { PromoBanner } from "@/components/PromoBanner";
import { SecondaryPromoBanner } from "@/components/SecondaryPromoBanner";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <NewArrivals />
        <FeatureSection />
        <ShopByCategory />
        <SpecialOffers />
        <PromoBanner />
        <SecondaryPromoBanner />
      </main>
      <footer className="py-8 px-6 border-t border-border text-center text-sm text-muted-foreground">
        <p>© 2024 Sparke Electronics. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
