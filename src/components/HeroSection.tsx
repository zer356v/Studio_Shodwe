import { Button } from "@/components/ui/button";
import speakerHero from "@/assets/speaker-hero.jpg";

export const HeroSection = () => {
  return (
    <section className="min-h-screen pt-20 grid md:grid-cols-2">
      <div className="flex flex-col justify-center px-6 md:px-12 lg:px-20 py-16 md:py-0">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-light leading-tight mb-6">
          Premium Electronics<br />
          <span className="font-normal">Selected By Experts</span>
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-md">
          Discover Our Collection
        </p>
        <Button variant="outline" size="lg" className="w-fit px-8">
          Shop All
        </Button>
      </div>
      
      <div className="relative bg-secondary md:bg-transparent overflow-hidden">
        <img 
          src={speakerHero} 
          alt="Premium speaker close-up" 
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};
