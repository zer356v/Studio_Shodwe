import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/ProductCard";
import { useToast } from "@/hooks/use-toast";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Star, ChevronRight, Minus, Plus, ChevronDown } from "lucide-react";
import productSpeaker from "@/assets/product-speaker.jpg";
import productHeadphones from "@/assets/product-headphones.jpg";
import productLaptop from "@/assets/product-laptop.jpg";
import productEarbuds from "@/assets/product-earbuds.jpg";
import productPhone from "@/assets/product-phone.jpg";

// Mock product data - in real app, fetch from API/database
const products = {
  "1": {
    id: 1,
    name: "PJX Smartphone 10G, 128GB",
    sku: "0001",
    price: 675,
    rating: 4.8,
    reviewCount: 23,
    images: [productPhone, productPhone],
    description: "Experience the latest in mobile technology with the PJX Smartphone 10G. Featuring 128GB of storage, advanced camera system, and lightning-fast performance.",
    colors: ["Space Gray", "Silver"],
    relatedProducts: [
      { id: 2, name: "Premium Wireless Headphones", price: 299, image: productHeadphones, isSale: true, originalPrice: 399 },
      { id: 3, name: "Polar Turn5 Portable Speaker", price: 250, image: productSpeaker, isNew: true },
      { id: 5, name: "Premium Wireless Earbuds", price: 189, image: productEarbuds, isSale: true, originalPrice: 250 },
    ],
  },
  "2": {
    id: 2,
    name: "Premium Wireless Headphones",
    sku: "0002",
    price: 299,
    originalPrice: 399,
    rating: 4.6,
    reviewCount: 18,
    images: [productHeadphones, productHeadphones],
    description: "Immerse yourself in studio-quality sound with active noise cancellation and premium comfort for all-day listening.",
    colors: ["Black", "Silver"],
    relatedProducts: [
      { id: 1, name: "PJX Smartphone 10G, 128GB", price: 675, image: productPhone, isNew: true },
      { id: 3, name: "Polar Turn5 Portable Speaker", price: 250, image: productSpeaker, isNew: true },
      { id: 5, name: "Premium Wireless Earbuds", price: 189, image: productEarbuds, isSale: true, originalPrice: 250 },
    ],
  },
  "3": {
    id: 3,
    name: "Polar Turn5 Portable Speaker",
    sku: "0014",
    price: 250,
    rating: 4.1,
    reviewCount: 15,
    images: [productSpeaker, productSpeaker],
    description: "Powerful portable speaker with 360-degree sound, waterproof design, and 12-hour battery life for music on the go.",
    colors: ["Silver", "Black"],
    relatedProducts: [
      { id: 1, name: "PJX Smartphone 10G, 128GB", price: 675, image: productPhone, isNew: true },
      { id: 4, name: "PJX Gaming Laptop 15.6\"", price: 1350, image: productLaptop, isNew: true },
      { id: 5, name: "Premium Wireless Earbuds", price: 189, image: productEarbuds, isSale: true, originalPrice: 250 },
      { id: 2, name: "Premium Wireless Headphones", price: 299, image: productHeadphones, isSale: true, originalPrice: 399 },
    ],
  },
  "4": {
    id: 4,
    name: "PJX Gaming Laptop 15.6\"",
    sku: "0015",
    price: 1350,
    rating: 4.9,
    reviewCount: 31,
    images: [productLaptop, productLaptop],
    description: "High-performance gaming laptop with the latest graphics card, ultra-fast processor, and stunning display for immersive gaming.",
    colors: ["Black", "Gray"],
    relatedProducts: [
      { id: 1, name: "PJX Smartphone 10G, 128GB", price: 675, image: productPhone, isNew: true },
      { id: 2, name: "Premium Wireless Headphones", price: 299, image: productHeadphones, isSale: true, originalPrice: 399 },
      { id: 3, name: "Polar Turn5 Portable Speaker", price: 250, image: productSpeaker, isNew: true },
    ],
  },
  "5": {
    id: 5,
    name: "Premium Wireless Earbuds",
    sku: "0020",
    price: 189,
    originalPrice: 250,
    rating: 4.4,
    reviewCount: 27,
    images: [productEarbuds, productEarbuds],
    description: "True wireless earbuds with active noise cancellation, crystal-clear audio, and all-day battery life in a compact design.",
    colors: ["White", "Black"],
    relatedProducts: [
      { id: 1, name: "PJX Smartphone 10G, 128GB", price: 675, image: productPhone, isNew: true },
      { id: 2, name: "Premium Wireless Headphones", price: 299, image: productHeadphones, isSale: true, originalPrice: 399 },
      { id: 3, name: "Polar Turn5 Portable Speaker", price: 250, image: productSpeaker, isNew: true },
    ],
  },
};

const reviews = [
  {
    id: 1,
    author: "Ava Howard",
    date: "Apr 25, 2022",
    rating: 5,
    title: "Highly recommend",
    content: "The online shopping experience was very easy and smooth. I was a bit hesitant if this is right for me. Though there is a lot of relevant information on their site I still wanted to double-check some product specs, like the material and dimensions. Their agents were so professional, attentive and provided very accurate information. Overall, I am quite satisfied with their quality.",
    verified: true,
  },
];

export default function ProductDetail() {
  const { id } = useParams();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);

  const product = products[id as keyof typeof products];

  const handleAddToCart = () => {
    toast({
      title: "Added to cart",
      description: `${quantity} × ${product.name} added to your cart.`,
    });
  };

  const handleBuyNow = () => {
    toast({
      title: "Proceeding to checkout",
      description: "Redirecting to checkout page...",
    });
  };

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="pt-24 pb-20">
        {/* Breadcrumbs */}
        <div className="px-6 md:px-12 lg:px-20 mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">{product.name}</span>
          </div>
        </div>

        {/* Product Info Section */}
        <div className="px-6 md:px-12 lg:px-20 mb-20">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              <div className="aspect-square bg-secondary rounded-sm overflow-hidden">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square bg-secondary rounded-sm overflow-hidden border-2 transition-colors ${
                      selectedImage === index ? "border-foreground" : "border-transparent"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div>
              <h1 className="text-3xl md:text-4xl font-light mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-foreground text-foreground"
                          : "text-border"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} | {product.reviewCount} reviews
                </span>
              </div>

              <p className="text-sm text-muted-foreground mb-2">SKU: {product.sku}</p>
              <p className="text-2xl font-medium mb-6">${product.price.toFixed(2)}</p>

              <p className="text-muted-foreground mb-8">{product.description}</p>

              {/* Color Selection */}
              <div className="mb-6">
                <p className="text-sm font-medium mb-3">Color</p>
                <div className="flex gap-2">
                  {product.colors.map((color, index) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(index)}
                      className={`w-10 h-10 rounded-full border-2 transition-colors ${
                        selectedColor === index ? "border-foreground" : "border-border"
                      } ${index === 0 ? "bg-gray-300" : "bg-gray-800"}`}
                      aria-label={color}
                    />
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center border border-border rounded-sm">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-secondary transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="px-6 py-3 border-x border-border min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-secondary transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button 
                  size="lg" 
                  className="flex-1 bg-foreground text-background hover:bg-foreground/90"
                  onClick={handleAddToCart}
                >
                  Add to Cart
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="flex-1"
                  onClick={handleBuyNow}
                >
                  Buy Now
                </Button>
              </div>

              {/* Product Info Accordions */}
              <div className="space-y-4">
                <Collapsible>
                  <CollapsibleTrigger className="flex items-center justify-between w-full py-4 border-t border-border hover:text-accent transition-colors">
                    <span className="font-medium">Product Info</span>
                    <ChevronDown className="h-5 w-5" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pb-4 text-sm text-muted-foreground">
                    I'm a product detail. I'm a great place to add more details about your product such as sizing, material, care instructions and cleaning instructions.
                  </CollapsibleContent>
                </Collapsible>

                <Collapsible>
                  <CollapsibleTrigger className="flex items-center justify-between w-full py-4 border-t border-border hover:text-accent transition-colors">
                    <span className="font-medium">Return & Refund Policy</span>
                    <ChevronDown className="h-5 w-5" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pb-4 text-sm text-muted-foreground">
                    I'm a return policy. I'm a great place to let your customers know what to do in case they've changed their mind about their purchase, or if they're dissatisfied with a product.
                  </CollapsibleContent>
                </Collapsible>

                <Collapsible>
                  <CollapsibleTrigger className="flex items-center justify-between w-full py-4 border-t border-b border-border hover:text-accent transition-colors">
                    <span className="font-medium">Shipping Info</span>
                    <ChevronDown className="h-5 w-5" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pb-4 text-sm text-muted-foreground">
                    I'm a shipping policy. I'm a great place to add more information about your shipping methods, packaging and cost.
                  </CollapsibleContent>
                </Collapsible>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="px-6 md:px-12 lg:px-20 mb-20">
          <h2 className="text-2xl font-light mb-8">Reviews</h2>
          
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Rating Summary */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-6 w-6 ${
                        i < Math.floor(product.rating)
                          ? "fill-foreground text-foreground"
                          : "text-border"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-2xl font-medium">{product.rating}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-8">
                Based on {product.reviewCount} reviews
              </p>
              <Button variant="outline" size="lg">
                Leave a Review
              </Button>
            </div>

            {/* Rating Breakdown */}
            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = stars === 5 ? 7 : stars === 4 ? 4 : stars === 3 ? 2 : stars === 2 ? 2 : 0;
                const percentage = (count / product.reviewCount) * 100;
                return (
                  <div key={stars} className="flex items-center gap-4">
                    <span className="text-sm w-12">{stars} stars</span>
                    <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                      <div
                        className="h-full bg-foreground"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-sm w-8 text-right">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reviews List */}
          <div className="space-y-8">
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <p className="text-sm">{product.reviewCount} reviews</p>
              <div className="flex gap-4 text-sm">
                <span className="text-muted-foreground">Filter by rating: All stars</span>
                <span className="text-muted-foreground">Sort by: Most Relevant</span>
              </div>
            </div>

            {reviews.map((review) => (
              <div key={review.id} className="pb-8 border-b border-border">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-medium mb-1">{review.author} • {review.date}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? "fill-foreground text-foreground"
                                : "text-border"
                            }`}
                          />
                        ))}
                      </div>
                      {review.verified && (
                        <Badge variant="outline" className="text-xs">
                          ✓ Verified
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                <p className="font-medium mb-2">{review.title}</p>
                <p className="text-sm text-muted-foreground">{review.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Frequently Bought Together */}
        <div className="px-6 md:px-12 lg:px-20">
          <h2 className="text-2xl font-light mb-8">Frequently Bought Together</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {product.relatedProducts.map((relatedProduct) => (
              <ProductCard key={relatedProduct.id} {...relatedProduct} />
            ))}
          </div>
        </div>
      </main>

      <footer className="py-8 px-6 border-t border-border text-center text-sm text-muted-foreground">
        <p>© 2024 Sparke Electronics. All rights reserved.</p>
      </footer>
    </div>
  );
}
