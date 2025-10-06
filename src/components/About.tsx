import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Shield, Award, Users, Clock } from "lucide-react";

const About = () => {
  const stats = [
    {
      icon: <Shield className="w-8 h-8" />,
      number: "10,000+",
      label: "Laptops Serviced",
      description: "Successfully repaired gaming laptops"
    },
    {
      icon: <Award className="w-8 h-8" />,
      number: "15+",
      label: "Years Experience", 
      description: "In gaming hardware service"
    },
    {
      icon: <Users className="w-8 h-8" />,
      number: "50+",
      label: "Expert Technicians",
      description: "ASUS certified professionals"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      number: "24-48h",
      label: "Avg Turnaround",
      description: "Fast service delivery"
    }
  ];

  return (
    <section id="about" className="py-20 bg-background relative overflow-hidden">
      {/* Video Background */}
      <video 
        autoPlay 
        muted 
        loop 
        className="absolute inset-0 w-full h-full object-cover opacity-5"
      >
        <source src="/videos/vid_3.mp4" type="video/mp4" />
      </video>

      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-l from-transparent via-rgb-secondary to-transparent"></div>
        <div className="absolute top-40 left-20 w-72 h-72 bg-rgb-secondary/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-rgb-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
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
            Why Choose Our
            <span className="block bg-gradient-rgb bg-clip-text text-transparent">
              Gaming Service Center
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            As an authorized ASUS service partner, we specialize in gaming laptop repairs with 
            certified technicians, genuine parts, and industry-leading turnaround times.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0, scale: 0.9 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, rotateY: 10 }}
            >
              <Card className="p-6 text-center bg-card/30 backdrop-blur-md border-border hover:border-rgb-primary/50 transition-all duration-300 hover:shadow-rgb group">
                <div className="text-rgb-primary group-hover:text-rgb-secondary transition-colors mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-lg font-semibold text-rgb-primary mb-2">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white">
              Authorized ASUS Gaming 
              <span className="block text-rgb-primary">Service Excellence</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Our state-of-the-art service center is equipped with the latest diagnostic tools and 
              staffed by ASUS-certified technicians who understand the unique demands of gaming hardware. 
              We maintain an extensive inventory of genuine ASUS parts to ensure your gaming laptop 
              performs at its peak.
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-rgb-primary rounded-full mt-3"></div>
                <div>
                  <h4 className="text-white font-semibold">Certified Technicians</h4>
                  <p className="text-muted-foreground text-sm">ASUS-trained professionals with gaming hardware expertise</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-rgb-secondary rounded-full mt-3"></div>
                <div>
                  <h4 className="text-white font-semibold">Genuine Parts Only</h4>
                  <p className="text-muted-foreground text-sm">Original ASUS components for optimal performance and warranty protection</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-rgb-tertiary rounded-full mt-3"></div>
                <div>
                  <h4 className="text-white font-semibold">Advanced Diagnostics</h4>
                  <p className="text-muted-foreground text-sm">Professional-grade testing equipment for accurate problem identification</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ x: 100, opacity: 0, rotateY: -20 }}
            whileInView={{ x: 0, opacity: 1, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <Card className="p-8 bg-gradient-dark border border-rgb-primary/30 backdrop-blur-md">
              <div className="text-center space-y-4">
                <div className="text-6xl font-bold bg-gradient-rgb bg-clip-text text-transparent">
                  99.2%
                </div>
                <div className="text-xl font-semibold text-white">
                  Customer Satisfaction
                </div>
                <div className="text-muted-foreground">
                  Based on 5,000+ service reviews
                </div>
                <div className="pt-4">
                  <div className="flex justify-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-6 h-6 text-yellow-400">
                        ⭐
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
            <div className="absolute -inset-4 bg-gradient-rgb opacity-20 blur-xl rounded-2xl -z-10"></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;