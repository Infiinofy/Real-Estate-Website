import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 bg-gradient-luxury relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-luxury-gold rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-luxury-emerald rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-serif font-bold  mb-6 text-black/80">
            Ready to Find Your
            <span className="block text-gradient-gold mt-2">Perfect Property?</span>
          </h2>
          
          <p className="text-xl text-balck/90 mb-10 max-w-2xl mx-auto leading-relaxed text-black">
            Our expert team is here to guide you through every step of your 
            real estate journey. Schedule a consultation today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-luxury-gold text-primary hover:bg-luxury-gold/90 hover:shadow-gold transition-all duration-300 text-lg px-8 py-6 group"
            >
              Schedule a Visit
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button
              size="lg"
              className="border-5 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary transition-all duration-300 text-lg px-8 py-6 group text-white"
            >
              <Phone className="mr-2 group-hover:scale-110 transition-all duration-300 text-white group-hover:text-black" size={20} />
              Call Us Now
            </Button>
          </div>

          <div className="mt-12 pt-12 border-t border-black/20">
            <p className="text-black/70 text-sm ">
              Available Monday - Saturday, 9:00 AM - 7:00 PM
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
