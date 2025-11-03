import { ShoppingCart, Menu, User } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import Studio_Shodwe from "../assets/Studio_Shodwe.png"

export const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 z-50 border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={Studio_Shodwe} alt="" className="w-auto h-12"/>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm hover:text-accent transition-colors">Home</Link>
          <Link to="/shop" className="text-sm hover:text-accent transition-colors">Shop</Link>
          <Link to="/about" className="text-sm hover:text-accent transition-colors">About</Link>
          <a href="#" className="text-sm hover:text-accent transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <User className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <ShoppingCart className="h-5 w-5" />
          </Button>
          
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-6 mt-8">
                <Link to="/" className="text-lg hover:text-accent transition-colors">Home</Link>
                <Link to="/shop" className="text-lg hover:text-accent transition-colors">Shop</Link>
                <Link to="/about" className="text-lg hover:text-accent transition-colors">About</Link>
                <a href="#" className="text-lg hover:text-accent transition-colors">Contact</a>
                <Button variant="outline" className="mt-4">
                  <User className="h-4 w-4 mr-2" />
                  Log In
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};
