import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-dark relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-rgb-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-rgb-secondary/10 rounded-full blur-3xl"></div>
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
            Get In Touch
            <span className="block bg-gradient-rgb bg-clip-text text-transparent">
              Send Us A Message
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to get your ASUS gaming laptop serviced? Drop us a message and our expert technicians will get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-border">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Full Name
                    </label>
                    <Input 
                      placeholder="Enter your full name"
                      className="bg-muted/50 border-border focus:border-rgb-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">
                      Email Address
                    </label>
                    <Input 
                      type="email"
                      placeholder="your.email@example.com"
                      className="bg-muted/50 border-border focus:border-rgb-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Phone Number
                  </label>
                  <Input 
                    type="tel"
                    placeholder="+91 9876543210"
                    className="bg-muted/50 border-border focus:border-rgb-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Laptop Model
                  </label>
                  <Input 
                    placeholder="e.g., ASUS ROG Strix G15"
                    className="bg-muted/50 border-border focus:border-rgb-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">
                    Service Required
                  </label>
                  <Textarea 
                    placeholder="Describe the issue or service you need..."
                    rows={4}
                    className="bg-muted/50 border-border focus:border-rgb-primary resize-none"
                  />
                </div>

                <Button variant="gaming" size="lg" className="w-full">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 p-4 bg-card/30 backdrop-blur-sm rounded-lg border border-border"
                >
                  <div className="w-12 h-12 bg-rgb-primary/20 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-rgb-primary" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Phone</h4>
                    <p className="text-muted-foreground">+91 98765 43210</p>
                    <p className="text-muted-foreground">+91 87654 32109</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 p-4 bg-card/30 backdrop-blur-sm rounded-lg border border-border"
                >
                  <div className="w-12 h-12 bg-rgb-secondary/20 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-rgb-secondary" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Email</h4>
                    <p className="text-muted-foreground">support@asusgaming.in</p>
                    <p className="text-muted-foreground">repair@asusgaming.in</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 p-4 bg-card/30 backdrop-blur-sm rounded-lg border border-border"
                >
                  <div className="w-12 h-12 bg-rgb-tertiary/20 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-rgb-tertiary" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">Service Centers</h4>
                    <p className="text-muted-foreground">Mumbai • Delhi • Bangalore</p>
                    <p className="text-muted-foreground">Chennai • Hyderabad • Pune</p>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="bg-card/20 backdrop-blur-sm p-6 rounded-lg border border-border">
              <h4 className="text-white font-medium mb-4">Service Hours</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Monday - Friday</span>
                  <span className="text-white">9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Saturday</span>
                  <span className="text-white">10:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sunday</span>
                  <span className="text-white">11:00 AM - 4:00 PM</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;