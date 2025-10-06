import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, Wrench } from "lucide-react";
import laptopImage from "@/assets/laptopimg.png";

const Hero = () => {
  return (
    <section className="min-h-screen relative overflow-hidden bg-gradient-dark flex items-center">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-rgb-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-rgb-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rgb-tertiary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "4s" }}></div>
      </div>
      
      {/* Video Background */}
      <video 
        autoPlay 
        muted 
        loop 
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      >
        <source src="/videos/vid_1.mp4" type="video/mp4" />
      </video>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <motion.h1 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-6xl lg:text-7xl font-bold text-white leading-tight"
            >
              Elite Gaming
              <span className="block bg-gradient-rgb bg-clip-text text-transparent">
                Laptop Services
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl text-muted-foreground leading-relaxed"
            >
              Professional repair, maintenance, and optimization services for ASUS gaming laptops. 
              Keep your machine at peak performance with our expert technicians.
            </motion.p>
            
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Button
                variant="gaming"
                size="xl"
                className="group"
                onClick={() => {
                  const section = document.getElementById("services");
                  if (section) {
                    section.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Book Service Now
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Button>
              
<Button
  variant="hero"
  size="xl"
  onClick={() => {
    const section = document.getElementById("laptops");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }}
>
  View Laptops
</Button>

            </motion.div>
            
            {/* Feature Pills */}
            <motion.div 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-wrap gap-4 pt-8"
            >
              <div className="flex items-center space-x-2 bg-card/20 backdrop-blur-sm px-4 py-2 rounded-full border border-rgb-primary/30">
                <Zap className="w-4 h-4 text-rgb-primary" />
                <span className="text-sm text-white">Fast Turnaround</span>
              </div>
              <div className="flex items-center space-x-2 bg-card/20 backdrop-blur-sm px-4 py-2 rounded-full border border-rgb-secondary/30">
                <Shield className="w-4 h-4 text-rgb-secondary" />
                <span className="text-sm text-white">Warranty Protected</span>
              </div>
              <div className="flex items-center space-x-2 bg-card/20 backdrop-blur-sm px-4 py-2 rounded-full border border-rgb-tertiary/30">
                <Wrench className="w-4 h-4 text-rgb-tertiary" />
                <span className="text-sm text-white">Expert Technicians</span>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right Content - 3D Laptop */}
          <motion.div 
            initial={{ x: 100, opacity: 0, rotateY: 45 }}
            animate={{ x: 0, opacity: 1, rotateY: 0 }}
            
            transition={{ delay: 0.4, duration: 1.2, ease: "easeOut" }}
            className="relative"
          >
            <motion.div
              animate={{ 
                rotateX: [0, 5, 0],
                rotateY: [0, 10, 0],
                z: [0, 50, 0]
              }}
              transition={{ 
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative transform-gpu perspective-1000"
            >
              <img 
                src={laptopImage}
                alt="ASUS Gaming Laptop"
                className="w-full max-w-2xl mx-auto filter drop-shadow-2xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;