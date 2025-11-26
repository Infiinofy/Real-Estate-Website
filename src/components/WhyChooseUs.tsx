import { Award, Shield, Users, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Award,
    title: "Award-Winning Excellence",
    description: "Recognized for our commitment to quality and customer satisfaction across the real estate industry.",
  },
  {
    icon: Shield,
    title: "Trusted & Transparent",
    description: "Complete transparency in all transactions with legal compliance and secure documentation.",
  },
  {
    icon: Users,
    title: "Expert Guidance",
    description: "Experienced team of real estate professionals dedicated to finding your perfect property.",
  },
  {
    icon: TrendingUp,
    title: "Investment Value",
    description: "Strategic locations and premium developments ensuring excellent returns on investment.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-luxury-gold text-sm font-medium tracking-wider uppercase">
            Our Advantage
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mt-4 mb-6">
            Why Choose Banashankari
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We combine decades of expertise with modern innovation to deliver 
            unparalleled real estate experiences
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-8 text-center hover:shadow-luxury transition-all duration-500 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-luxury-gold/10 mb-6 group-hover:bg-luxury-gold/20 transition-colors">
                  <Icon className="text-luxury-gold" size={32} />
                </div>
                <h3 className="text-xl font-serif font-semibold text-primary mb-4 group-hover:text-luxury-gold transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
