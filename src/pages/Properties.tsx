import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Bed, Bath, Square, ArrowRight, SlidersHorizontal, X } from "lucide-react";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import heroImage from "@/assets/hero-luxury-property.jpg";

const properties = [
  {
    id: 1,
    image: property1,
    title: "Luxury Villa Estate",
    location: "Banashankari, Bangalore",
    city: "Banashankari",
    price: "₹8.5 Cr",
    beds: 4,
    baths: 5,
    area: "4,500",
    status: "Available",
    type: "Villa",
  },
  {
    id: 2,
    image: property2,
    title: "Premium Penthouse",
    location: "JP Nagar, Bangalore",
    city: "JP Nagar",
    price: "₹6.2 Cr",
    beds: 3,
    baths: 4,
    area: "3,200",
    status: "New Launch",
    type: "Penthouse",
  },
  {
    id: 3,
    image: property3,
    title: "Modern Apartment Complex",
    location: "Jayanagar, Bangalore",
    city: "Jayanagar",
    price: "₹2.8 Cr",
    beds: 3,
    baths: 3,
    area: "2,100",
    status: "Available",
    type: "Apartment",
  },
  {
    id: 4,
    image: property1,
    title: "Executive Residence",
    location: "Banashankari, Bangalore",
    city: "Banashankari",
    price: "₹5.5 Cr",
    beds: 4,
    baths: 4,
    area: "3,800",
    status: "Available",
    type: "Villa",
  },
  {
    id: 5,
    image: property2,
    title: "Sky Garden Apartment",
    location: "JP Nagar, Bangalore",
    city: "JP Nagar",
    price: "₹3.2 Cr",
    beds: 3,
    baths: 3,
    area: "2,400",
    status: "Available",
    type: "Apartment",
  },
  {
    id: 6,
    image: property3,
    title: "Heritage Villa",
    location: "Jayanagar, Bangalore",
    city: "Jayanagar",
    price: "₹7.8 Cr",
    beds: 5,
    baths: 6,
    area: "5,200",
    status: "New Launch",
    type: "Villa",
  },
];

const Properties = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const cityFilter = searchParams.get("city");
  
  const filteredProperties = cityFilter
    ? properties.filter((property) => property.city === cityFilter)
    : properties;

  const clearCityFilter = () => {
    searchParams.delete("city");
    setSearchParams(searchParams);
  };

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <section className="relative pt-32 pb-16 min-h-[60vh] flex items-center overflow-hidden">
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

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl animate-fade-in">
            <span className="text-luxury-gold text-sm font-medium tracking-wider uppercase bg-luxury-gold/10 px-4 py-2 rounded-full inline-block">
              Our Portfolio
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary-foreground mt-4 mb-6">
              {cityFilter ? `Properties in ${cityFilter}` : "Premium Properties"}
            </h1>
            <p className="text-primary-foreground/90 text-lg">
              {cityFilter 
                ? `Explore our curated selection of luxury properties in ${cityFilter}.`
                : "Discover exceptional properties that match your lifestyle and aspirations. Each property is carefully curated to meet the highest standards of luxury and comfort."}
            </p>
            {cityFilter && (
              <Button
                variant="outline"
                onClick={clearCityFilter}
                className="mt-6 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary hover:border-primary-foreground"
              >
                <X size={16} className="mr-2" />
                Clear Filter
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Filters */}
      {/* <section className="py-8 border-b border-border sticky top-20 bg-background/95 backdrop-blur-md z-40">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="outline" className="hover:border-luxury-gold">
              <SlidersHorizontal size={16} className="mr-2" />
              All Filters
            </Button>
            <div className="flex flex-wrap gap-2">
              {["All", "Villa", "Apartment", "Penthouse", "Commercial"].map((filter) => (
                <Badge
                  key={filter}
                  variant={filter === "All" ? "default" : "outline"}
                  className={`cursor-pointer hover:bg-luxury-gold hover:text-primary transition-colors px-4 py-2 ${
                    filter === "All" ? "bg-luxury-gold text-primary" : ""
                  }`}
                >
                  {filter}
                </Badge>
              ))}
            </div>
            <div className="ml-auto text-sm text-muted-foreground">
              Showing {filteredProperties.length} {cityFilter ? `in ${cityFilter}` : "properties"}
            </div>
          </div>
        </div>
      </section> */}

      {/* Properties Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          {filteredProperties.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg mb-4">
                No properties found {cityFilter && `in ${cityFilter}`}.
              </p>
              <Button
                onClick={clearCityFilter}
                className="bg-luxury-gold text-primary hover:shadow-gold"
              >
                View All Properties
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((property, index) => (
              <Card
                key={property.id}
                className="group overflow-hidden hover:shadow-elevated transition-all duration-500 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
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

                  <Link to={`/property/${property.id}`}>
                    <Button
                      variant="outline"
                      className="w-full group/btn hover:bg-luxury-gold hover:text-primary hover:border-luxury-gold transition-all duration-300"
                    >
                      View Details
                      <ArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={16} />
                    </Button>
                  </Link>
                </div>
              </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Properties;
