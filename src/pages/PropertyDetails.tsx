import { useParams, useNavigate, Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Bed, Bath, Square, Download, Calendar, Check } from "lucide-react";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";

// Property data (same as in Properties.tsx)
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
    description: "Experience unparalleled luxury in these expansive villas. Located in a posh Bangalore suburb, these properties offer private gardens, personal pools, and bespoke interiors.",
    amenities: ["Private Pool", "Garden", "Home Theatre", "Jacuzzi", "Servant Quarters", "Gym"],
    planFile: "/plans/luxury-villa-estate-plan.pdf",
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
    description: "Stunning penthouse offering panoramic city views with modern architecture and premium finishes. Perfect for those seeking luxury living in the heart of the city.",
    amenities: ["Sky Lounge", "Infinity Pool", "Smart Home", "Private Elevator", "Terrace Garden", "Clubhouse"],
    planFile: "/plans/premium-penthouse-plan.pdf",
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
    description: "Contemporary apartments designed for modern living. Featuring spacious layouts, premium amenities, and excellent connectivity to all major landmarks.",
    amenities: ["Swimming Pool", "Gym", "Children's Play Area", "Clubhouse", "Power Backup", "Security"],
    planFile: "/plans/modern-apartment-complex-plan.pdf",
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
    description: "Elegant executive villas designed for sophisticated living. Features include landscaped gardens, modern interiors, and premium fixtures throughout.",
    amenities: ["Garden", "Modular Kitchen", "Study Room", "Parking", "Security", "Vastu Compliant"],
    planFile: "/plans/executive-residence-plan.pdf",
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
    description: "Beautiful apartments with sky gardens offering a blend of nature and modern living. Enjoy lush green spaces while living in the city.",
    amenities: ["Sky Garden", "Gym", "Yoga Deck", "Swimming Pool", "Clubhouse", "Kids Play Area"],
    planFile: "/plans/sky-garden-apartment-plan.pdf",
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
    description: "Majestic heritage-inspired villas combining traditional architecture with modern amenities. Spacious layouts perfect for large families.",
    amenities: ["Private Pool", "Garden", "Home Theatre", "Servant Quarters", "Study", "Prayer Room"],
    planFile: "/plans/heritage-villa-plan.pdf",
  },
];

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = properties.find((p) => p.id === Number(id));

  if (!property) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-6 py-32 text-center">
          <h1 className="text-4xl font-serif font-bold text-primary mb-4">
            Property Not Found
          </h1>
          <Button onClick={() => navigate("/properties")} className="bg-luxury-gold text-primary">
            Back to Properties
          </Button>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Property Header */}
      <section className="pt-32 pb-8">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mb-4">
                {property.title}
              </h1>
              <div className="flex items-center text-muted-foreground mb-4">
                <MapPin size={20} className="mr-2 text-luxury-gold" />
                <span className="text-lg">{property.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pb-16">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Column - Image and Details */}
              <div className="lg:col-span-2 space-y-8">
                {/* Main Image */}
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-luxury-gold text-primary font-medium text-sm px-4 py-2">
                      {property.status}
                    </Badge>
                  </div>
                </div>

                {/* About Section */}
                <Card className="p-8">
                  <h2 className="text-3xl font-serif font-bold text-primary mb-4">
                    About {property.title}
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {property.description}
                  </p>
                </Card>

                {/* Amenities Section */}
                <Card className="p-8">
                  <h2 className="text-3xl font-serif font-bold text-primary mb-6">
                    Amenities
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {property.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-luxury-gold/10">
                          <Check size={14} className="text-luxury-gold" />
                        </div>
                        <span className="text-muted-foreground">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Location Map Placeholder */}
                <Card className="p-8">
                  <h2 className="text-3xl font-serif font-bold text-primary mb-6">
                    Location
                  </h2>
                  <div className="bg-muted rounded-lg h-64 flex items-center justify-center">
                    <div className="relative w-full h-full rounded-lg overflow-hidden">
                      <img
                        src={property2}
                        alt="Location map"
                        className="w-full h-full object-cover opacity-50"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <MapPin size={48} className="text-luxury-gold" />
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Right Column - Pricing Card */}
              <div className="lg:col-span-1">
                <Card className="p-8 sticky top-24 shadow-elevated">
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-luxury-gold mb-2">
                      {property.price}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Ready to move
                    </div>
                  </div>

                  {/* Property Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-border">
                    <div className="flex items-center gap-3">
                      <Bed size={20} className="text-luxury-gold" />
                      <div>
                        <div className="font-semibold text-primary">{property.beds}</div>
                        <div className="text-xs text-muted-foreground">Bedrooms</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Bath size={20} className="text-luxury-gold" />
                      <div>
                        <div className="font-semibold text-primary">{property.baths}</div>
                        <div className="text-xs text-muted-foreground">Bathrooms</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Square size={20} className="text-luxury-gold" />
                      <div>
                        <div className="font-semibold text-primary">{property.area}</div>
                        <div className="text-xs text-muted-foreground">sqft</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Square size={20} className="text-luxury-gold" />
                      <div>
                        <div className="font-semibold text-primary">{property.type}</div>
                        <div className="text-xs text-muted-foreground">Property Type</div>
                      </div>
                    </div>
                  </div>

                  {/* Location with Map Preview */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-primary mb-3">Location</h3>
                    <div className="bg-muted rounded-lg h-48 overflow-hidden mb-3">
                      <img
                        src={property2}
                        alt="Location preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <Link to="/schedule">
                      <Button
                        className="w-full bg-luxury-gold text-primary hover:shadow-gold transition-all duration-300 text-base py-6"
                        size="lg"
                      >
                        <Calendar className="mr-2" size={18} />
                        Schedule a Site Visit
                      </Button>
                    </Link>
                    <a href={property.planFile} download={`${property.title}-Plan.pdf`}>
                      <Button
                        variant="outline"
                        className="w-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-base py-6"
                        size="lg"
                      >
                        <Download className="mr-2" size={18} />
                        Download Plan
                      </Button>
                    </a>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default PropertyDetails;
