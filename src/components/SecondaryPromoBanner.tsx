import { Button } from "@/components/ui/button";
import promoHeadphones from "@/assets/promo-headphones.jpg";

export const SecondaryPromoBanner = () => {
  return (
    <section className="relative py-32 px-6 md:px-12 lg:px-20 overflow-hidden bg-[#4a4838]">
      <div className="absolute inset-0 opacity-80">
        <img
          src={promoHeadphones}
          alt="Premium headphones"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="relative max-w-2xl text-background">
        <h2 className="text-4xl md:text-5xl font-light mb-2">
          25% Off<br />Top Rated Headphones
        </h2>
        <p className="text-lg mb-8 text-background/90">
          Explore Limited Time Offers
        </p>
        <Button size="lg" variant="secondary" className="px-8">
          Shop Now
        </Button>
        <p className="mt-8 text-sm text-background/80">VOLVE Wireless Headphones</p>
      </div>
    </section>
  );
};
