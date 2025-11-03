import { ProductCard } from "./ProductCard";
import productHeadphones from "@/assets/product-headphones.jpg";
import productPhone from "@/assets/product-phone.jpg";
import productSpeaker from "@/assets/product-speaker.jpg";

const products = [
  {
    id: 1,
    name: "PJX Smartphone 10G, 128GB",
    price: 675,
    image: productPhone,
    isNew: true
  },
  {
    id: 2,
    name: "Premium Wireless Headphones",
    price: 299,
    image: productHeadphones,
    isNew: true
  },
  {
    id: 3,
    name: "Polar Turn5 Portable Speaker",
    price: 250,
    image: productSpeaker,
    isNew: true
  },
  {
    id: 4,
    name: "PJX Smartphone 10G Pro",
    price: 899,
    image: productPhone,
    isNew: true
  }
];

export const NewArrivals = () => {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-20">
      <h2 className="text-3xl md:text-4xl font-light mb-12">New Arrivals</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  );
};
