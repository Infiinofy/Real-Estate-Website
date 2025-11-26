import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@/assets/hero-luxury-property.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury residential development showcasing premium architecture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50" />
      </div>

      {/* Animated decorative elements */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-luxury-gold/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-luxury-emerald/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-32">
        <div className="max-w-4xl animate-fade-in-up">
          <div className="inline-block mb-6">
            <span className="text-luxury-gold text-sm font-medium tracking-wider uppercase bg-luxury-gold/10 px-4 py-2 rounded-full">
              Premium ENCLAVES
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary-foreground mb-6 leading-tight">
            Discover Your
            <span className="block text-gradient-gold">Dream Home</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-10 max-w-2xl leading-relaxed">
            Experience luxury living in thoughtfully designed spaces. 
            Banashankari Real Estate brings you premium properties that 
            redefine elegance and sophistication.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="bg-luxury-gold text-primary hover:bg-luxury-gold/90 hover:shadow-gold transition-all duration-300 text-lg px-8 py-6 group"
            >
              Explore Properties
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-300 text-lg px-8 py-6 group text-black"
            >
              <Play className="mr-2  text-black group-hover:scale-110 transition-transform" size={20} />
              Watch Video
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-20 max-w-2xl">
            {[
              { number: "500+", label: "Properties Sold" },
              { number: "15+", label: "Years Experience" },
              { number: "98%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="text-3xl md:text-4xl font-serif font-bold text-luxury-gold mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-primary-foreground/80 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-luxury-gold rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
