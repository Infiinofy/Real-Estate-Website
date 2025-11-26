import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Award, Users, Building, Target } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const stats = [
    { number: "15+", label: "Years of Excellence" },
    { number: "500+", label: "Properties Delivered" },
    { number: "5000+", label: "Happy Families" },
    { number: "25+", label: "Industry Awards" },
  ];

  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for excellence in every project, ensuring the highest quality standards.",
    },
    {
      icon: Users,
      title: "Customer First",
      description: "Our clients are at the heart of everything we do, driving our commitment to service.",
    },
    {
      icon: Building,
      title: "Innovation",
      description: "We embrace innovation to create modern, sustainable living spaces.",
    },
    {
      icon: Target,
      title: "Integrity",
      description: "We conduct business with complete transparency and unwavering integrity.",
    },
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl animate-fade-in">
            <span className="text-luxury-gold text-sm font-medium tracking-wider uppercase">
              Our Story
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary mt-4 mb-6">
              Building Dreams Since 2009
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Banashankari Real Estate has been at the forefront of luxury property development 
              in Bangalore for over a decade. We're not just building properties; we're creating 
              homes where memories are made and dreams come true.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-luxury">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl md:text-5xl font-serif font-bold text-luxury-gold mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-primary-foreground/80 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="p-8 hover:shadow-luxury transition-all duration-500 animate-fade-in">
              <h2 className="text-3xl font-serif font-bold text-primary mb-4">
                Our Mission
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                To deliver exceptional real estate experiences through innovative design, 
                superior quality, and unwavering commitment to customer satisfaction. We aim 
                to transform the landscape of luxury living while maintaining the highest 
                standards of integrity and professionalism.
              </p>
            </Card>

            <Card className="p-8 hover:shadow-luxury transition-all duration-500 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <h2 className="text-3xl font-serif font-bold text-primary mb-4">
                Our Vision
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                To be recognized as India's most trusted and innovative real estate developer, 
                known for creating sustainable, luxurious communities that enhance the quality 
                of life for generations to come. We envision a future where every family finds 
                their perfect home with Banashankari.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <span className="text-luxury-gold text-sm font-medium tracking-wider uppercase">
              Our Core Values
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mt-4 mb-6">
              What Drives Us
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our values are the foundation of everything we do, guiding us in 
              creating exceptional experiences for our clients
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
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
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <span className="text-luxury-gold text-sm font-medium tracking-wider uppercase">
              Our Journey
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mt-4 mb-6">
              Milestones of Excellence
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-12">
            {[
              { year: "2009", title: "Foundation", desc: "Banashankari Real Estate was established with a vision to revolutionize luxury living." },
              { year: "2013", title: "First Major Project", desc: "Successfully delivered our first major residential complex, setting new standards in quality." },
              { year: "2018", title: "Industry Recognition", desc: "Awarded 'Best Luxury Developer' for outstanding commitment to excellence." },
              { year: "2024", title: "Continued Growth", desc: "Expanded portfolio to over 500+ delivered properties and counting." },
            ].map((milestone, index) => (
              <div
                key={index}
                className="flex gap-8 items-start animate-slide-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-3xl font-serif font-bold text-luxury-gold">
                    {milestone.year}
                  </span>
                </div>
                <div className="flex-grow border-l-2 border-luxury-gold pl-8 pb-8">
                  <h3 className="text-2xl font-serif font-semibold text-primary mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {milestone.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default About;
