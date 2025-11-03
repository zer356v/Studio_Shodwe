import { ProductCard } from "./ProductCard";
import { Button } from "@/components/ui/button";
import productHeadphones from "@/assets/product-headphones.jpg";
import productSpeaker from "@/assets/product-speaker.jpg";
import productTablet from "@/assets/product-tablet.jpg";
import productLaptop from "@/assets/product-laptop.jpg";

const saleProducts = [
  {
    id: 1,
    name: "Polar Float Wireless Speaker",
    price: 112.5,
    originalPrice: 150,
    image: productSpeaker,
    isSale: true,
  },
  {
    id: 2,
    name: "VOLVE Smart Home Speaker",
    price: 412.5,
    originalPrice: 550,
    image: productHeadphones,
    isSale: true,
  },
  {
    id: 3,
    name: 'Ove Tablet FD Plus 12.3", 64GB',
    price: 675,
    originalPrice: 900,
    image: productTablet,
    isSale: true,
  },
  {
    id: 4,
    name: 'PJX Gaming Laptop 15.6", 512GB',
    price: 1350,
    originalPrice: 1800,
    image: productLaptop,
    isSale: true,
  },
];

export const SpecialOffers = () => {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-20">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl md:text-4xl font-light">Special Offers</h2>
        <Button variant="outline" size="lg">
          View All
        </Button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
        {saleProducts.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  );
};
