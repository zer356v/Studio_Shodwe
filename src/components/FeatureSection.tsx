import { Button } from "@/components/ui/button";

export const FeatureSection = () => {
  return (
    <section className="relative py-32 px-6 md:px-12 lg:px-20 bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      <div className="relative max-w-2xl">
        <h2 className="text-4xl md:text-5xl font-light mb-8">
          The Next Generation<br />of Sound
        </h2>
        <Button variant="secondary" size="lg" className="px-8">
          Explore
        </Button>
      </div>
    </section>
  );
};
