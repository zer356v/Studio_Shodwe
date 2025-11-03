import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  isNew?: boolean;
  isSale?: boolean;
  originalPrice?: number;
}

export const ProductCard = ({ id, name, price, image, isNew, isSale, originalPrice }: ProductCardProps) => {
  return (
    <Link to={`/product/${id}`} className="group cursor-pointer">
      <div className="relative aspect-[3/4] mb-4 overflow-hidden rounded-sm bg-secondary">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {isNew && (
          <Badge className="absolute top-4 left-4 bg-foreground text-background">
            NEW
          </Badge>
        )}
        {isSale && (
          <Badge className="absolute top-4 left-4 bg-foreground text-background">
            SALE
          </Badge>
        )}
      </div>
      <h3 className="text-sm font-medium mb-2">{name}</h3>
      <div className="flex items-center gap-2">
        {originalPrice && (
          <p className="text-sm text-muted-foreground line-through">
            ${originalPrice.toFixed(2)}
          </p>
        )}
        <p className="text-sm font-medium">
          ${price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
};
