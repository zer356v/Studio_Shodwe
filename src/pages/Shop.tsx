import { useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import { Slider } from "@/components/ui/slider";
import { ChevronDown } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import productPhone from "@/assets/product-phone.jpg";
import productHeadphones from "@/assets/product-headphones.jpg";
import productSpeaker from "@/assets/product-speaker.jpg";
import productLaptop from "@/assets/product-laptop.jpg";
import productTablet from "@/assets/product-tablet.jpg";
import productEarbuds from "@/assets/product-earbuds.jpg";

const allProducts = [
  { id: 1, name: "PJX Smartphone 10G, 128GB", price: 675, image: productPhone, isNew: true, category: "phones" },
  { id: 2, name: "Premium Wireless Headphones", price: 299, image: productHeadphones, isSale: true, originalPrice: 399, category: "headphones" },
  { id: 3, name: "Polar Turn5 Portable Speaker", price: 250, image: productSpeaker, isNew: true, category: "speakers" },
  { id: 4, name: "PJX Gaming Laptop 15.6\"", price: 1350, image: productLaptop, isNew: true, category: "laptops" },
  { id: 5, name: "Premium Wireless Earbuds", price: 189, image: productEarbuds, isSale: true, originalPrice: 250, category: "headphones" },
  { id: 6, name: "PJX Tablet Pro 12.9\"", price: 899, image: productTablet, isNew: true, category: "tablets" },
];

const categories = [
  "All Products",
  "Featured Special Offers",
  "Laptops & Tablets",
  "New Arrivals",
  "Phones & Accessories",
  "Speakers & Headphones",
  "Special Offers",
];

export default function Shop() {
  const [priceRange, setPriceRange] = useState([500]);
  const [selectedCategory, setSelectedCategory] = useState("All Products");

  const filteredProducts = allProducts.filter(
    (product) => product.price >= priceRange[0]
  );

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="px-6 md:px-12 lg:px-20">
          <h1 className="text-3xl md:text-4xl font-light mb-12">
            {selectedCategory}
          </h1>

          <div className="grid lg:grid-cols-4 gap-12">
            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-6">
              {/* Browse by */}
              <div>
                <h3 className="font-medium mb-4">Browse by</h3>
                <nav className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`block w-full text-left text-sm py-1 hover:text-accent transition-colors ${
                        selectedCategory === category
                          ? "underline underline-offset-4"
                          : "text-muted-foreground"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Filter by */}
              <div>
                <h3 className="font-medium mb-4">Filter by</h3>
                
                {/* Price Filter */}
                <Collapsible defaultOpen>
                  <CollapsibleTrigger className="flex items-center justify-between w-full py-2 hover:text-accent transition-colors">
                    <span className="text-sm font-medium">Price</span>
                    <ChevronDown className="h-4 w-4" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pt-4 space-y-4">
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={1500}
                      min={0}
                      step={50}
                      className="w-full"
                    />
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">${priceRange[0]}</span>
                      <span className="text-muted-foreground">$1,500</span>
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                {/* Color Filter */}
                <Collapsible defaultOpen className="mt-6">
                  <CollapsibleTrigger className="flex items-center justify-between w-full py-2 hover:text-accent transition-colors">
                    <span className="text-sm font-medium">Color</span>
                    <ChevronDown className="h-4 w-4" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pt-4">
                    <div className="flex gap-2 flex-wrap">
                      <button className="w-8 h-8 rounded-full bg-gray-800 border-2 border-border hover:border-foreground transition-colors" />
                      <button className="w-8 h-8 rounded-full bg-gray-300 border-2 border-border hover:border-foreground transition-colors" />
                      <button className="w-8 h-8 rounded-full bg-white border-2 border-border hover:border-foreground transition-colors" />
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-muted-foreground">
                  {filteredProducts.length} products
                </p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-8 px-6 border-t border-border text-center text-sm text-muted-foreground">
        <p>© 2024 Sparke Electronics. All rights reserved.</p>
      </footer>
    </div>
  );
}
