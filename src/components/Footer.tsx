import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import asusLogo from "@/assets/asuslogo.png";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  ExternalLink
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-dark border-t border-rgb-primary/20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rgb-primary to-transparent"></div>
        <div className="absolute top-10 right-10 w-80 h-80 bg-rgb-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-rgb-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center space-x-3">
              <img 
                src={asusLogo} 
                alt="ASUS Republic of Gamers" 
                className="h-10 w-auto"
              />
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Your trusted ASUS gaming laptop service center. Professional repairs, 
              maintenance, and upgrades with genuine parts and expert technicians.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/AsusIndia/" target="_blank" rel="noopener noreferrer">
  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-rgb-primary">
    <Facebook className="w-5 h-5" />
  </Button>
</a>

              <a href="https://twitter.com/ASUS" target="_blank" rel="noopener noreferrer">
  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-rgb-secondary">
    <Twitter className="w-5 h-5" />
  </Button>
</a>
<a href="https://instagram.com/asus" target="_blank" rel="noopener noreferrer">
  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-rgb-tertiary">
    <Instagram className="w-5 h-5" />
  </Button>
</a>
<a href="https://youtube.com/asus" target="_blank" rel="noopener noreferrer">
  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-rgb-primary">
    <Youtube className="w-5 h-5" />
  </Button>
</a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h3 className="text-xl font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="#services" className="text-muted-foreground hover:text-rgb-primary transition-colors">Our Services</a></li>
              <li><a href="#laptops" className="text-muted-foreground hover:text-rgb-primary transition-colors">Featured Laptops</a></li>
              <li><a href="#about" className="text-muted-foreground hover:text-rgb-primary transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-rgb-primary transition-colors">Contact</a></li>
              <li><a href="/warranty" className="text-muted-foreground hover:text-rgb-primary transition-colors">Warranty Info</a></li>
              <li><a href="/support" className="text-muted-foreground hover:text-rgb-primary transition-colors">Support Portal</a></li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 className="text-xl font-semibold text-white mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li><span className="text-muted-foreground">Hardware Repair</span></li>
              <li><span className="text-muted-foreground">Performance Upgrades</span></li>
              <li><span className="text-muted-foreground">Cooling System Service</span></li>
              <li><span className="text-muted-foreground">Display Repair</span></li>
              <li><span className="text-muted-foreground">Data Recovery</span></li>
              <li><span className="text-muted-foreground">Gaming Optimization</span></li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h3 className="text-xl font-semibold text-white mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-rgb-primary mt-1 flex-shrink-0" />
                <div className="text-muted-foreground">
                  <p>123 Tech Park, Electronic City</p>
                  <p>Bangalore, Karnataka 560100</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-rgb-secondary flex-shrink-0" />
                <span className="text-muted-foreground">+91 80-4567-8900</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-rgb-tertiary flex-shrink-0" />
                <span className="text-muted-foreground">service@asus-gaming.in</span>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-rgb-primary mt-1 flex-shrink-0" />
                <div className="text-muted-foreground">
                  <p>Mon - Sat: 9:00 AM - 7:00 PM</p>
                  <p>Sun: 10:00 AM - 5:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-16 pt-8 border-t border-border/50"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-muted-foreground text-sm">
              © 2024 ASUS Gaming Service Center. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <Link to="/privacy" className="text-muted-foreground hover:text-rgb-primary transition-colors">
                Privacy Policy
              </Link>
              <a href="/terms" className="text-muted-foreground hover:text-rgb-primary transition-colors">
                Terms of Service
              </a>
              <a 
                href="https://asus.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-rgb-primary transition-colors flex items-center space-x-1"
              >
                <span>Official ASUS</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;