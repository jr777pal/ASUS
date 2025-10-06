import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import asusLogo from "@/assets/asuslogo.png";

const Header = () => {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-rgb-primary/20"
    >
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center space-x-3"
          >
            <img 
              src={asusLogo} 
              alt="ASUS Republic of Gamers" 
              className="h-12 w-auto"
            />
          </motion.div>
          
          <motion.div 
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="hidden md:flex items-center space-x-8"
          >
            <a href="#services" className="text-foreground hover:text-rgb-primary transition-colors">Services</a>
            <a href="#laptops" className="text-foreground hover:text-rgb-primary transition-colors">Laptops</a>
            <a href="#about" className="text-foreground hover:text-rgb-primary transition-colors">About</a>
            <a href="#contact" className="text-foreground hover:text-rgb-primary transition-colors">Contact</a>
          </motion.div>
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <Button
              variant="gaming"
              size="lg"
              onClick={() => {
                const section = document.getElementById("services");
                if (section) {
                  section.scrollIntoView({ behavior: "smooth" });
                }
              }}
            >
              Get Service
            </Button>
          </motion.div>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;