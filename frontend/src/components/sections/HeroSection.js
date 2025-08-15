import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { ArrowDown, Star } from "lucide-react";

const HeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cream via-cream to-gold/10">
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-meat-red rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-gold rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-meat-red/50 rounded-full animate-pulse delay-500"></div>
      </div>

      {/* Sausage Image */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className={`transform transition-all duration-2000 ${isLoaded ? 'scale-100 opacity-20' : 'scale-0 opacity-0'}`}>
          <div className="w-96 h-96 bg-gradient-to-r from-meat-red/20 to-gold/20 rounded-full flex items-center justify-center">
            <div className="w-80 h-20 bg-gradient-to-r from-meat-red/40 to-meat-red/60 rounded-full relative shadow-2xl">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-16 bg-gradient-to-r from-meat-red/60 to-meat-red/80 rounded-full"></div>
              {/* Steam effect */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                <div className="w-2 h-8 bg-white/30 rounded-full animate-pulse"></div>
                <div className="w-1 h-6 bg-white/20 rounded-full ml-4 animate-pulse delay-300"></div>
                <div className="w-1 h-4 bg-white/15 rounded-full -ml-6 animate-pulse delay-700"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className={`transform transition-all duration-1000 delay-500 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="inline-flex items-center space-x-2 mb-4">
            <Star className="w-6 h-6 text-gold fill-current" />
            <span className="text-gold font-semibold text-lg tracking-wide">PREMIUM SIFAT</span>
            <Star className="w-6 h-6 text-gold fill-current" />
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold text-meat-red mb-6 tracking-tight">
            MEAT CITY
          </h1>
          
          <p className="text-2xl md:text-3xl text-gold font-semibold mb-4 tracking-wide">
            Premium kolbasa shahri
          </p>
          
          <p className="text-xl text-meat-red/80 font-medium mb-8">
            Har bir bo'lak — san'at asari!
          </p>
          
          <div className="max-w-3xl mx-auto mb-12">
            <p className="text-lg text-gray-700 leading-relaxed">
              Biz har bir kolbasani eng sifatli go'sht, tabiiy ziravorlar va asrlar davomida 
              sinovdan o'tgan retseptlar asosida tayyorlaymiz. Bu shunchaki kolbasa emas — 
              bu ta'm dunyosiga sayohat.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={scrollToProducts}
              size="lg"
              className="bg-meat-red hover:bg-meat-red/90 text-white px-8 py-4 text-lg font-semibold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Mahsulotlarimizni Ko'ring
            </Button>
            
            <Button 
              onClick={scrollToContact}
              variant="outline"
              size="lg"
              className="border-2 border-gold text-gold hover:bg-gold hover:text-white px-8 py-4 text-lg font-semibold transform hover:scale-105 transition-all duration-300"
            >
              Buyurtma Berish
            </Button>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex flex-col items-center animate-bounce">
            <span className="text-gray-500 text-sm mb-2">Pastga suring</span>
            <ArrowDown className="w-6 h-6 text-gray-500" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;