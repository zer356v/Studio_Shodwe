import { Button } from "@/components/ui/button";
import promoSpeakers from "@/assets/promo-speakers.jpg";

export const PromoBanner = () => {
  return (
    <section className="relative py-32 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={promoSpeakers}
          alt="Premium speakers"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/40" />
      </div>
      
      <div className="relative max-w-2xl text-background">
        <h2 className="text-4xl md:text-5xl font-light mb-4">
          Buy One and<br />Get The Second 50% Off
        </h2>
        <p className="text-xl mb-8 text-background/90">
          On All Speakers and Headphones
        </p>
        <Button size="lg" variant="secondary" className="px-8">
          Shop Now
        </Button>
      </div>
    </section>
  );
};
