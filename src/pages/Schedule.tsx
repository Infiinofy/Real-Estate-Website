import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-luxury-property.jpg";

const Schedule = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <section className="relative pt-32 pb-8 min-h-[60vh] flex items-center overflow-hidden">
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
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <span className="text-luxury-gold text-sm font-medium tracking-wider uppercase bg-luxury-gold/10 px-4 py-2 rounded-full inline-block">
              Book Your Visit
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-primary-foreground mt-4 mb-6">
              Schedule a Site Visit
            </h1>
            <p className="text-primary-foreground/90 text-lg">
              Choose a convenient time to visit our premium properties. Our team will be ready to guide you through your dream home.
            </p>
          </div>
        </div>
      </section>

      {/* Google Calendar Section */}
      <section className="pb-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-xl overflow-hidden shadow-elevated">
              {/* Google Calendar Appointment Scheduling begin */}
              <iframe 
                src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ30rkz0fZ3elBSQ7lpdV7kk79sXFzA37vZ5KI49PGjFdAa3TnBZokbt9gRpwDeKh16XkhUXqJdi?gv=true" 
                style={{ border: 0 }} 
                width="100%" 
                height="600" 
                frameBorder="0"
                title="Schedule Appointment"
              />
              {/* end Google Calendar Appointment Scheduling */}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Schedule;
