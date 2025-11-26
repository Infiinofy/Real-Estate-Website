import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { MapPin, Building2, ArrowRight } from "lucide-react";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";

const cities = [
  {
    id: 1,
    name: "Banashankari",
    image: property1,
    propertyCount: 45,
    description: "Premium residential projects with excellent connectivity",
  },
  {
    id: 2,
    name: "JP Nagar",
    image: property2,
    propertyCount: 32,
    description: "Luxury apartments and villas in a prime location",
  },
  {
    id: 3,
    name: "Jayanagar",
    image: property3,
    propertyCount: 28,
    description: "Exclusive properties in one of Bangalore's finest neighborhoods",
  },
];

const FeaturedProperties = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-luxury-gold text-sm font-medium tracking-wider uppercase">
            Explore by Location
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mt-4 mb-6">
            Featured Cities
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover premium properties in Bangalore's most sought-after locations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cities.map((city, index) => (
            <Link
              key={city.id}
              to={`/properties?city=${encodeURIComponent(city.name)}`}
            >
              <Card
                className="group overflow-hidden hover:shadow-elevated transition-all duration-500 animate-fade-in-up cursor-pointer"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="relative overflow-hidden h-72">
                  <img
                    src={city.image}
                    alt={`Properties in ${city.name}, Bangalore`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin size={20} className="text-luxury-gold" />
                      <h3 className="text-2xl font-serif font-bold">
                        {city.name}
                      </h3>
                    </div>
                    
                    <p className="text-white/90 text-sm mb-4">
                      {city.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-luxury-gold">
                        <Building2 size={18} />
                        <span className="font-semibold">{city.propertyCount} Properties</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-white group-hover:text-luxury-gold transition-colors">
                        <span className="text-sm font-medium">Explore</span>
                        <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
