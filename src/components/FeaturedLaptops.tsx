import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ExternalLink, Cpu, HardDrive, Monitor, Zap } from "lucide-react";

const FeaturedLaptops = () => {
  const laptops = [
    {
      name: "ROG Zephyrus G16",
      series: "Gaming Ultrabook",
      specs: {
        processor: "Intel Core i9-13900H",
        graphics: "RTX 4080",
        ram: "32GB DDR5",
        storage: "2TB SSD",
        display: "16\" 240Hz OLED"
      },
      price: "₹2,99,990",
      link: "https://rog.asus.com/laptops/rog-zephyrus/rog-zephyrus-g16-2023/",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      name: "ROG Strix SCAR 18",
      series: "Ultimate Gaming",
      specs: {
        processor: "Intel Core i9-13980HX", 
        graphics: "RTX 4090",
        ram: "64GB DDR5",
        storage: "4TB SSD",
        display: "18\" 240Hz QHD+"
      },
      price: "₹4,99,990",
      link: "https://rog.asus.com/laptops/rog-strix/rog-strix-scar-18-2023/",
      gradient: "from-red-500 to-orange-500"
    },
    {
      name: "TUF Gaming A15",
      series: "Performance Value",
      specs: {
        processor: "AMD Ryzen 9 7940HS",
        graphics: "RTX 4070",
        ram: "16GB DDR5", 
        storage: "1TB SSD",
        display: "15.6\" 165Hz FHD"
      },
      price: "₹1,39,990",
      link: "https://www.asus.com/laptops/for-gaming/tuf-gaming/asus-tuf-gaming-a15-2023/",
      gradient: "from-green-500 to-teal-500"
    },
    {
      name: "ROG Flow X13",
      series: "Convertible Gaming",
      specs: {
        processor: "AMD Ryzen 9 7940HS",
        graphics: "RTX 4060",
        ram: "32GB LPDDR5",
        storage: "1TB SSD", 
        display: "13.4\" 120Hz Touch"
      },
      price: "₹1,79,990",
      link: "https://rog.asus.com/laptops/rog-flow/rog-flow-x13-2023/",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      name: "ROG Zephyrus M16",
      series: "Creator Gaming",
      specs: {
        processor: "Intel Core i9-13900H",
        graphics: "RTX 4070",
        ram: "32GB DDR5",
        storage: "2TB SSD",
        display: "16\" 165Hz QHD+"
      },
      price: "₹2,49,990", 
      link: "https://rog.asus.com/laptops/rog-zephyrus/rog-zephyrus-m16-2023/",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      name: "TUF Gaming F15",
      series: "Entry Gaming",
      specs: {
        processor: "Intel Core i7-12700H",
        graphics: "RTX 4050",
        ram: "16GB DDR4",
        storage: "512GB SSD",
        display: "15.6\" 144Hz FHD"
      },
      price: "₹89,990",
      link: "https://www.asus.com/laptops/for-gaming/tuf-gaming/asus-tuf-gaming-f15-2023/",
      gradient: "from-gray-600 to-gray-800"
    }
  ];

  return (
    <section id="laptops" className="py-20 bg-gradient-dark relative overflow-hidden">
      {/* Video Background */}
      <video 
        autoPlay 
        muted 
        loop 
        className="absolute inset-0 w-full h-full object-cover opacity-10"
      >
        <source src="/videos/vid_2.mp4" type="video/mp4" />
      </video>

      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-rgb-tertiary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-rgb-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-white mb-6">
            Flagship Gaming
            <span className="block bg-gradient-rgb bg-clip-text text-transparent">
              Laptops
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore ASUS's top-tier gaming laptops designed for ultimate performance and immersive gaming experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {laptops.map((laptop, index) => (
            <motion.div
              key={index}
              initial={{ y: 80, opacity: 0, rotateX: 45 }}
              whileInView={{ y: 0, opacity: 1, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              whileHover={{ y: -10, rotateY: 5 }}
              className="transform-gpu"
            >
              <Card className="p-6 h-full bg-card/30 backdrop-blur-md border border-border hover:border-rgb-primary/50 transition-all duration-500 hover:shadow-rgb-lg group overflow-hidden relative">
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${laptop.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                <div className="relative z-10 space-y-6">
                  <div>
                    <div className="text-sm text-rgb-primary font-medium mb-1">{laptop.series}</div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-rgb-primary transition-colors">
                      {laptop.name}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center text-sm">
                      <Cpu className="w-4 h-4 text-rgb-primary mr-3" />
                      <span className="text-muted-foreground">{laptop.specs.processor}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Monitor className="w-4 h-4 text-rgb-secondary mr-3" />
                      <span className="text-muted-foreground">{laptop.specs.graphics}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Zap className="w-4 h-4 text-rgb-tertiary mr-3" />
                      <span className="text-muted-foreground">{laptop.specs.ram}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <HardDrive className="w-4 h-4 text-rgb-primary mr-3" />
                      <span className="text-muted-foreground">{laptop.specs.storage}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Monitor className="w-4 h-4 text-rgb-secondary mr-3" />
                      <span className="text-muted-foreground">{laptop.specs.display}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <div className="text-3xl font-bold text-white mb-4">
                      {laptop.price}
                    </div>
                    <Button 
                      variant="gaming" 
                      className="w-full group"
                      onClick={() => window.open(laptop.link, '_blank')}
                    >
                      View Details
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedLaptops;