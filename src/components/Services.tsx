import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Wrench, Shield, Zap, Cpu, HardDrive, Monitor, Fan, Battery, Gamepad2
} from "lucide-react";

const Services = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmation, setConfirmation] = useState(false);
  const [form, setForm] = useState({
    laptop: "",
    name: "",
    number: "",
    description: "",
    email: ""
  });

  const handleInput = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDialogOpen(false);
    setConfirmation(true);
    setForm({ laptop: "", name: "", number: "", description: "", email: "" });
    setTimeout(() => setConfirmation(false), 3000);
  };

  const services = [
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Hardware Repair",
      description: "Complete diagnosis and repair of gaming laptop hardware issues",
      price: "₹2,500 - ₹15,000",
      features: ["Motherboard repair", "Component replacement", "Diagnostic testing"]
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Preventive Maintenance", 
      description: "Regular maintenance to keep your gaming rig in peak condition",
      price: "₹1,500 - ₹3,500",
      features: ["Deep cleaning", "Thermal paste renewal", "Performance optimization"]
    },
    {
      icon: <Fan className="w-8 h-8" />,
      title: "Cooling System Service",
      description: "Specialized cooling system maintenance for gaming laptops",
      price: "₹2,000 - ₹5,000",
      features: ["Fan replacement", "Heat sink cleaning", "Liquid cooling service"]
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "Performance Upgrade",
      description: "Hardware upgrades to boost your gaming performance",
      price: "₹3,000 - ₹25,000",
      features: ["RAM upgrade", "SSD installation", "Graphics optimization"]
    },
    {
      icon: <HardDrive className="w-8 h-8" />,
      title: "Data Recovery",
      description: "Professional data recovery services for gaming setups",
      price: "₹2,500 - ₹8,000", 
      features: ["Lost file recovery", "System restoration", "Backup solutions"]
    },
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Display Repair",
      description: "Gaming display repair and calibration services",
      price: "₹4,000 - ₹18,000",
      features: ["Screen replacement", "Color calibration", "Backlight repair"]
    },
    {
      icon: <Battery className="w-8 h-8" />,
      title: "Battery Service",
      description: "Battery diagnostics and replacement for gaming laptops",
      price: "₹3,500 - ₹12,000",
      features: ["Battery testing", "Cell replacement", "Charging optimization"]
    },
    {
      icon: <Gamepad2 className="w-8 h-8" />,
      title: "Gaming Optimization",
      description: "Complete gaming setup optimization and tuning",
      price: "₹1,800 - ₹4,500",
      features: ["Game settings tuning", "Driver updates", "Performance monitoring"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-rgb-primary to-transparent"></div>
        <div className="absolute top-10 right-20 w-64 h-64 bg-rgb-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-80 h-80 bg-rgb-secondary/5 rounded-full blur-3xl"></div>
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
            Professional Gaming
            <span className="block bg-gradient-rgb bg-clip-text text-transparent">
              Laptop Services
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Expert technicians providing comprehensive repair, maintenance, and optimization services 
            for ASUS gaming laptops with transparent pricing in Indian Rupees.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <Card className="p-6 h-full bg-card/50 backdrop-blur-sm border-border hover:border-rgb-primary/50 transition-all duration-300 hover:shadow-rgb group">
                <div className="space-y-4">
                  <div className="text-rgb-primary group-hover:text-rgb-secondary transition-colors">
                    {service.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                  </div>
                  <div className="text-2xl font-bold text-rgb-primary">
                    {service.price}
                  </div>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-center">
                        <Zap className="w-3 h-3 text-rgb-tertiary mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant="service"
                    className="w-full mt-4"
                    onClick={() => setDialogOpen(true)}
                  >
                    Book Service
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Dialog Popup */}
      {dialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-card/90 border border-rgb-primary rounded-xl shadow-lg p-8 w-full max-w-md relative">
            <button
              className="absolute top-3 right-3 text-white hover:text-rgb-primary text-xl"
              onClick={() => setDialogOpen(false)}
              aria-label="Close"
            >
              ×
            </button>
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Book Service</h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-white mb-1">Laptop Model</label>
                <input
                  type="text"
                  name="laptop"
                  value={form.laptop}
                  onChange={handleInput}
                  required
                  className="w-full px-3 py-2 rounded bg-muted/50 border border-border text-white focus:border-rgb-primary outline-none"
                  placeholder="e.g., ASUS ROG Strix G15"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-1">Customer Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleInput}
                  required
                  className="w-full px-3 py-2 rounded bg-muted/50 border border-border text-white focus:border-rgb-primary outline-none"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-1">Customer Number</label>
                <input
                  type="tel"
                  name="number"
                  value={form.number}
                  onChange={handleInput}
                  required
                  className="w-full px-3 py-2 rounded bg-muted/50 border border-border text-white focus:border-rgb-primary outline-none"
                  placeholder="+91 9876543210"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-1">Description</label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleInput}
                  required
                  rows={3}
                  className="w-full px-3 py-2 rounded bg-muted/50 border border-border text-white focus:border-rgb-primary outline-none resize-none"
                  placeholder="Describe the issue or service you need..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInput}
                  required
                  className="w-full px-3 py-2 rounded bg-muted/50 border border-border text-white focus:border-rgb-primary outline-none"
                  placeholder="your.email@example.com"
                />
              </div>
              <Button
                variant="gaming"
                size="lg"
                className="w-full mt-4"
                type="submit"
              >
                Submit
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Popup */}
      {confirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-card/90 border border-rgb-primary rounded-xl shadow-lg p-8 w-full max-w-sm text-center">
            <h4 className="text-2xl font-bold text-white mb-4">Thank You!</h4>
            <p className="text-muted-foreground mb-2">
              Your service request has been submitted.<br />
              Our team will contact you soon.
            </p>
            <Button
              variant="gaming"
              size="lg"
              className="mt-4"
              onClick={() => setConfirmation(false)}
            >
            Close
            </Button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;

const sql = `
  INSERT INTO asus_service_requests 
    (service_type, laptop, customer_name, customer_number, description, email)
  VALUES (?, ?, ?, ?, ?, ?)
`;