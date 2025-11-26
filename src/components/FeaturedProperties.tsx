import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Bed, Bath, Square, ArrowRight } from "lucide-react";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";

const properties = [
  {
    id: 1,
    image: property1,
    title: "Luxury Villa Estate",
    location: "Banashankari, Bangalore",
    price: "₹8.5 Cr",
    beds: 4,
    baths: 5,
    area: "4,500",
    status: "Available",
    featured: true,
  },
  {
    id: 2,
    image: property2,
    title: "Premium Penthouse",
    location: "JP Nagar, Bangalore",
    price: "₹6.2 Cr",
    beds: 3,
    baths: 4,
    area: "3,200",
    status: "New Launch",
    featured: true,
  },
  {
    id: 3,
    image: property3,
    title: "Modern Apartment Complex",
    location: "Jayanagar, Bangalore",
    price: "₹2.8 Cr",
    beds: 3,
    baths: 3,
    area: "2,100",
    status: "Available",
    featured: false,
  },
];

const FeaturedProperties = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-luxury-gold text-sm font-medium tracking-wider uppercase">
            Curated Selection
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mt-4 mb-6">
            Featured Properties
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our handpicked collection of premium properties designed for 
            discerning buyers seeking excellence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <Card
              key={property.id}
              className="group overflow-hidden hover:shadow-elevated transition-all duration-500 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={property.image}
                  alt={`${property.title} - Luxury property in ${property.location}`}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-luxury-gold text-primary font-medium">
                    {property.status}
                  </Badge>
                </div>
                {property.featured && (
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary text-primary-foreground">
                      Featured
                    </Badge>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-serif font-semibold text-primary group-hover:text-luxury-gold transition-colors">
                    {property.title}
                  </h3>
                  <span className="text-xl font-bold text-luxury-gold">
                    {property.price}
                  </span>
                </div>

                <div className="flex items-center text-muted-foreground mb-4">
                  <MapPin size={16} className="mr-2" />
                  <span className="text-sm">{property.location}</span>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-border">
                  <div className="flex items-center gap-2">
                    <Bed size={18} className="text-luxury-gold" />
                    <span className="text-sm font-medium">{property.beds} Beds</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bath size={18} className="text-luxury-gold" />
                    <span className="text-sm font-medium">{property.baths} Baths</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Square size={18} className="text-luxury-gold" />
                    <span className="text-sm font-medium">{property.area} sqft</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full group/btn hover:bg-luxury-gold hover:text-primary hover:border-luxury-gold transition-all duration-300"
                >
                  View Details
                  <ArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={16} />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 px-8"
          >
            View All Properties
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
