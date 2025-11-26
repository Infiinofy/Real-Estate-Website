import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="text-2xl font-serif font-bold mb-6">
              <span>Banashankari</span>
              <span className="text-luxury-gold block mt-1">Real Estate</span>
            </div>
            <p className="text-primary-foreground/70 mb-6 leading-relaxed">
              Your trusted partner in luxury real estate. Building dreams, 
              delivering excellence since 2009.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-luxury-gold hover:text-primary transition-all duration-300"
                  aria-label={`Social media link ${index + 1}`}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "Properties", "About Us", "Services", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase().replace(" ", "-")}`}
                    className="text-primary-foreground/70 hover:text-luxury-gold transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6">Property Types</h3>
            <ul className="space-y-3">
              {["Luxury Villas", "Apartments", "Penthouses", "Commercial", "Plots"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-primary-foreground/70 hover:text-luxury-gold transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-luxury-gold mt-1 flex-shrink-0" size={18} />
                <span className="text-primary-foreground/70 text-sm">
                  123 Luxury Plaza, Banashankari,<br />
                  Bangalore - 560070
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-luxury-gold flex-shrink-0" size={18} />
                <a
                  href="tel:+919876543210"
                  className="text-primary-foreground/70 hover:text-luxury-gold transition-colors text-sm"
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-luxury-gold flex-shrink-0" size={18} />
                <a
                  href="mailto:info@banashankari.com"
                  className="text-primary-foreground/70 hover:text-luxury-gold transition-colors text-sm"
                >
                  info@banashankari.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-primary-foreground/60 text-sm">
              © 2024 Banashankari Real Estate. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-primary-foreground/60 hover:text-luxury-gold transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-luxury-gold transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-luxury-gold transition-colors">
                RERA Compliance
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
