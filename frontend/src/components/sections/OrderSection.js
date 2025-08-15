import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Phone, Clock, MapPin, Globe, Send, Star } from "lucide-react";
import { contactInfo } from "../../data/mockData";

const OrderSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => setIsPulsing(true), 1000);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("contact");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const handlePhoneCall = () => {
    window.open(`tel:${contactInfo.phone}`, '_self');
  };

  const handleWebsite = () => {
    window.open(`https://${contactInfo.website}`, '_blank');
  };

  const handleTelegram = () => {
    window.open(`https://t.me/${contactInfo.social.telegram.replace('@', '')}`, '_blank');
  };

  const handleInstagram = () => {
    window.open(`https://instagram.com/${contactInfo.social.instagram.replace('@', '')}`, '_blank');
  };

  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-meat-red to-red-800 relative overflow-hidden">
      {/* Background animation */}
      <div className="absolute inset-0 opacity-10">
        <div className={`absolute top-1/4 right-1/4 w-64 h-64 bg-gold rounded-full transition-all duration-3000 ${isPulsing ? 'animate-pulse scale-110' : 'scale-100'}`}></div>
        <div className={`absolute bottom-1/4 left-1/4 w-48 h-48 bg-white rounded-full transition-all duration-3000 delay-500 ${isPulsing ? 'animate-pulse scale-110' : 'scale-100'}`}></div>
        <div className={`absolute top-1/2 left-1/2 w-32 h-32 bg-gold/50 rounded-full transition-all duration-3000 delay-1000 ${isPulsing ? 'animate-pulse scale-110' : 'scale-100'}`}></div>
      </div>

      {/* Floating sausage pieces */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className={`absolute top-10 left-10 w-16 h-4 bg-gold/20 rounded-full transition-all duration-1000 ${isVisible ? 'animate-float opacity-30' : 'opacity-0'}`}></div>
        <div className={`absolute top-1/3 right-20 w-12 h-3 bg-white/20 rounded-full transition-all duration-1000 delay-300 ${isVisible ? 'animate-float opacity-30' : 'opacity-0'}`}></div>
        <div className={`absolute bottom-20 left-1/4 w-20 h-5 bg-gold/20 rounded-full transition-all duration-1000 delay-700 ${isVisible ? 'animate-float opacity-30' : 'opacity-0'}`}></div>
        <div className={`absolute bottom-1/3 right-10 w-14 h-4 bg-white/20 rounded-full transition-all duration-1000 delay-1000 ${isVisible ? 'animate-float opacity-30' : 'opacity-0'}`}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className={`text-center mb-12 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full mb-6">
              <Star className="w-6 h-6 text-gold fill-current" />
              <span className="text-white font-semibold text-lg">Haqiqiy lazzatni hoziroq sinang!</span>
              <Star className="w-6 h-6 text-gold fill-current" />
            </div>

            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Buyurtma Berish
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Eng mazali kolbasalar uchun bizga qo'ng'iroq qiling yoki ijtimoiy tarmoqlarda bog'laning
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Phone Card */}
            <Card className={`bg-white/10 backdrop-blur-md border-white/20 hover-lift transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-3 text-white text-xl">
                  <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <span>Telefon qo'ng'irog'i</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gold mb-2">{contactInfo.phone}</div>
                  <div className="text-white/80 mb-4">24/7 buyurtmalar qabul qilinadi</div>
                  <Button
                    onClick={handlePhoneCall}
                    size="lg"
                    className={`w-full bg-gold hover:bg-gold/90 text-meat-red font-bold py-3 transform hover:scale-105 transition-all duration-300 ${isPulsing ? 'animate-pulse' : ''}`}
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Hozir qo'ng'iroq qilish
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Online Contacts Card */}
            <Card className={`bg-white/10 backdrop-blur-md border-white/20 hover-lift transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-3 text-white text-xl">
                  <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                    <Send className="w-6 h-6 text-white" />
                  </div>
                  <span>Online bog'lanish</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  onClick={handleTelegram}
                  variant="outline"
                  className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20 py-3"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Telegram: {contactInfo.social.telegram}
                </Button>
                
                <Button
                  onClick={handleInstagram}
                  variant="outline"
                  className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20 py-3"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  Instagram: {contactInfo.social.instagram}
                </Button>

                <Button
                  onClick={handleWebsite}
                  variant="outline"
                  className="w-full bg-white/10 border-white/30 text-white hover:bg-white/20 py-3"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  Sayt: {contactInfo.website}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Additional Info */}
          <div className={`grid md:grid-cols-3 gap-6 transform transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <Card className="bg-white/10 backdrop-blur-md border-white/20 text-center">
              <CardContent className="p-6">
                <Clock className="w-8 h-8 text-gold mx-auto mb-3" />
                <h4 className="font-semibold text-white mb-2">Ish vaqti</h4>
                <p className="text-white/80 text-sm">
                  Dushanba-Juma: {contactInfo.workingHours.weekdays}<br />
                  Dam olish kunlari: {contactInfo.workingHours.weekend}
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20 text-center">
              <CardContent className="p-6">
                <MapPin className="w-8 h-8 text-gold mx-auto mb-3" />
                <h4 className="font-semibold text-white mb-2">Manzil</h4>
                <p className="text-white/80 text-sm">{contactInfo.address}</p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20 text-center">
              <CardContent className="p-6">
                <Star className="w-8 h-8 text-gold mx-auto mb-3 fill-current" />
                <h4 className="font-semibold text-white mb-2">Kafolat</h4>
                <p className="text-white/80 text-sm">
                  Sifat kafolati<br />
                  Tez yetkazib berish
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Final CTA */}
          <div className={`text-center mt-12 transform transition-all duration-1000 delay-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                🍖 Meat City - sizning premium kolbasa tanlovingiz! 🍖
              </h3>
              <p className="text-white/90 mb-6">
                Buyurtma berish uchun telefon qiling va o'zingizning sevimli ta'mingizni tanlang
              </p>
              <Button
                onClick={handlePhoneCall}
                size="lg"
                className={`bg-gold hover:bg-gold/90 text-meat-red font-bold px-8 py-4 text-lg transform hover:scale-110 transition-all duration-300 ${isPulsing ? 'animate-pulse' : ''}`}
              >
                <Phone className="w-6 h-6 mr-2" />
                {contactInfo.phone}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderSection;