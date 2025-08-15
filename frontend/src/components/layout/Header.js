import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gold/20">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-meat-red rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">🍖</span>
            </div>
            <h1 className="text-2xl font-bold text-meat-red tracking-tight">
              MEAT CITY
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection("hero")}
              className="text-gray-700 hover:text-meat-red transition-colors font-medium"
            >
              Bosh sahifa
            </button>
            <button 
              onClick={() => scrollToSection("products")}
              className="text-gray-700 hover:text-meat-red transition-colors font-medium"
            >
              Mahsulotlar
            </button>
            <button 
              onClick={() => scrollToSection("about")}
              className="text-gray-700 hover:text-meat-red transition-colors font-medium"
            >
              Biz haqimizda
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="text-gray-700 hover:text-meat-red transition-colors font-medium"
            >
              Aloqa
            </button>
            <Button 
              onClick={() => scrollToSection("contact")}
              className="bg-meat-red hover:bg-meat-red/90 text-white px-6 py-2"
            >
              Buyurtma berish
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-gold/20">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection("hero")}
                className="text-left text-gray-700 hover:text-meat-red transition-colors font-medium"
              >
                Bosh sahifa
              </button>
              <button 
                onClick={() => scrollToSection("products")}
                className="text-left text-gray-700 hover:text-meat-red transition-colors font-medium"
              >
                Mahsulotlar
              </button>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-left text-gray-700 hover:text-meat-red transition-colors font-medium"
              >
                Biz haqimizda
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-left text-gray-700 hover:text-meat-red transition-colors font-medium"
              >
                Aloqa
              </button>
              <Button 
                onClick={() => scrollToSection("contact")}
                className="bg-meat-red hover:bg-meat-red/90 text-white self-start px-6 py-2"
              >
                Buyurtma berish
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;