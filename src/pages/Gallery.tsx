import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/hero-luxury-property.jpg";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import { Users, Building2 } from "lucide-react";
import { useState } from "react";

const Gallery = () => {
  const [activeTab, setActiveTab] = useState<"team" | "projects">("team");

  // Team Members Data
  const teamMembers = [
    {
      id: 1,
      name: "Rajesh Kumar",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80",
      description: "Visionary leader with 15+ years of experience in luxury real estate development.",
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "Head of Sales",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80",
      description: "Expert in client relations with a proven track record of successful property deals.",
    },
    {
      id: 3,
      name: "Amit Patel",
      role: "Chief Architect",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=80",
      description: "Award-winning architect specializing in modern luxury residential design.",
    },
    {
      id: 4,
      name: "Sneha Reddy",
      role: "Project Manager",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&q=80",
      description: "Ensures timely delivery of projects with exceptional quality standards.",
    },
    {
      id: 5,
      name: "Vikram Singh",
      role: "Marketing Director",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80",
      description: "Creative strategist driving brand excellence and market presence.",
    },
    {
      id: 6,
      name: "Anita Desai",
      role: "Interior Designer",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80",
      description: "Transforms spaces into luxurious living experiences with elegant design.",
    },
  ];

  // Project Development Photos
  const projectPhotos = [
    {
      id: 1,
      title: "Luxury Villa Estate - Phase 1",
      location: "Banashankari",
      image: property1,
      status: "Completed",
      description: "Premium residential villas with modern amenities and landscaped gardens.",
    },
    {
      id: 2,
      title: "Premium Towers Construction",
      location: "JP Nagar",
      image: property2,
      status: "Under Construction",
      description: "High-rise luxury apartments with panoramic city views.",
    },
    {
      id: 3,
      title: "Heritage Villas Project",
      location: "Jayanagar",
      image: property3,
      status: "Completed",
      description: "Traditional architecture meets modern luxury in this exclusive development.",
    },
    {
      id: 4,
      title: "Sky Gardens Development",
      location: "Banashankari",
      image: heroImage,
      status: "Planning",
      description: "Innovative eco-friendly residential complex with rooftop gardens.",
    },
    {
      id: 5,
      title: "Executive Residences",
      location: "JP Nagar",
      image: property1,
      status: "Completed",
      description: "Sophisticated living spaces designed for executive families.",
    },
    {
      id: 6,
      title: "Modern Apartment Complex",
      location: "Jayanagar",
      image: property2,
      status: "Under Construction",
      description: "Contemporary apartments with state-of-the-art facilities.",
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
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
          <div className="max-w-3xl animate-fade-in text-center mx-auto">
            <span className="text-luxury-gold text-sm font-medium tracking-wider uppercase bg-luxury-gold/10 px-4 py-2 rounded-full inline-block">
              Our Gallery
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary-foreground mt-4 mb-6">
              Meet Our Team & Projects
            </h1>
            <p className="text-primary-foreground/90 text-lg">
              Discover the talented professionals behind our success and explore our portfolio of exceptional property developments.
            </p>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <section className="py-8 border-b border-border sticky top-20 bg-background/95 backdrop-blur-md z-40">
        <div className="container mx-auto px-6">
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setActiveTab("team")}
              className={`flex items-center gap-2 px-8 py-4 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === "team"
                  ? "bg-luxury-gold text-primary shadow-gold"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <Users size={20} />
              Our Team
            </button>
            <button
              onClick={() => setActiveTab("projects")}
              className={`flex items-center gap-2 px-8 py-4 rounded-lg font-semibold transition-all duration-300 ${
                activeTab === "projects"
                  ? "bg-luxury-gold text-primary shadow-gold"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <Building2 size={20} />
              Project Gallery
            </button>
          </div>
        </div>
      </section>

      {/* Team Gallery */}
      {activeTab === "team" && (
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
                Meet Our Experts
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                A dedicated team of professionals committed to making your real estate dreams a reality.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <Card
                  key={member.id}
                  className="group overflow-hidden hover:shadow-elevated transition-all duration-500 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative overflow-hidden h-80">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                    
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-2xl font-serif font-bold mb-1">
                        {member.name}
                      </h3>
                      <p className="text-luxury-gold font-semibold mb-3">
                        {member.role}
                      </p>
                      <p className="text-white/90 text-sm">
                        {member.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Gallery */}
      {activeTab === "projects" && (
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
                Our Development Projects
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Explore our portfolio of completed and ongoing luxury property developments across Bangalore.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projectPhotos.map((project, index) => (
                <Card
                  key={project.id}
                  className="group overflow-hidden hover:shadow-elevated transition-all duration-500 animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative overflow-hidden h-72">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge 
                        className={`font-medium ${
                          project.status === "Completed" 
                            ? "bg-green-500 text-white" 
                            : project.status === "Under Construction"
                            ? "bg-luxury-gold text-primary"
                            : "bg-blue-500 text-white"
                        }`}
                      >
                        {project.status}
                      </Badge>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-serif font-semibold text-primary mb-2 group-hover:text-luxury-gold transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center text-muted-foreground mb-3">
                      <Building2 size={16} className="mr-2 text-luxury-gold" />
                      <span className="text-sm">{project.location}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
};

export default Gallery;
