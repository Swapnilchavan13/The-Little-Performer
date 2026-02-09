import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { FloatingWand, FloatingMask, FloatingStar, AnimatedBlob, ConfettiDots } from "@/components/decorations/FloatingElements";

export function CTASection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    parentName: "",
    childAge: "",
    phone: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Enquiry Received!",
        description: "Thank you for your interest. We'll get back to you within 24 hours.",
      });
      setFormData({ parentName: "", childAge: "", phone: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  const whatsappNumber = "919876543210"; // Replace with actual number
  const whatsappMessage = encodeURIComponent(
    "Hi! I'm interested in The Little Performers program for my child."
  );

  return (
    <section id="enquire" className="section-padding bg-gradient-to-br from-tlp-coral-light/50 via-tlp-yellow-light/40 to-tlp-blue-light/50 relative overflow-hidden">
      {/* Background decorations */}
      <AnimatedBlob color="coral" size="lg" className="-top-20 -left-20" delay={0} />
      <AnimatedBlob color="blue" size="md" className="bottom-0 right-0" delay={1.5} />
      <AnimatedBlob color="yellow" size="sm" className="top-1/2 right-1/4" delay={2.5} />
      
      {/* Floating elements */}
      <FloatingWand className="top-20 right-[8%] hidden md:block" delay={0.4} />
      <FloatingMask className="bottom-24 left-[6%] hidden md:block" delay={0.9} />
      <FloatingStar className="top-32 left-[12%]" delay={0.2} size="lg" />
      <FloatingStar className="bottom-36 right-[15%]" delay={0.7} size="md" />
      <FloatingStar className="top-1/2 left-[3%]" delay={1.3} size="sm" />
      
      {/* Confetti */}
      <ConfettiDots count={14} />

      <div className="container-narrow mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.span 
            className="inline-block text-primary text-sm font-medium uppercase tracking-wider mb-4 px-4 py-2 bg-tlp-coral-light rounded-full border border-tlp-coral/30"
            whileHover={{ scale: 1.05 }}
          >
            Get Started
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
            A Safe, Joyful Space for Your Child
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to help your child discover their voice? Get in touch with us 
            today — we'd love to welcome you to The Little Performers family.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="p-6 md:p-8 rounded-3xl bg-card/90 backdrop-blur-sm shadow-card border-2 border-tlp-blue/30 relative overflow-hidden">
              <FloatingStar className="top-4 right-4" size="sm" delay={0.3} />
              
              <h3 className="text-xl font-serif font-semibold mb-6">
                Quick Enquiry Form
              </h3>
              
              <div className="space-y-5">
                <div>
                  <Label htmlFor="parentName" className="text-sm font-medium">
                    Parent's Name
                  </Label>
                  <Input
                    id="parentName"
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    placeholder="Your name"
                    className="mt-1.5 border-tlp-blue/30 focus:border-tlp-blue"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="childAge" className="text-sm font-medium">
                    Child's Age
                  </Label>
                  <Input
                    id="childAge"
                    value={formData.childAge}
                    onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                    placeholder="e.g., 6 years"
                    className="mt-1.5 border-tlp-blue/30 focus:border-tlp-blue"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone" className="text-sm font-medium">
                    Contact Number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="mt-1.5 border-tlp-blue/30 focus:border-tlp-blue"
                    required
                  />
                </div>
                
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    type="submit" 
                    variant="hero" 
                    size="lg" 
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Submit Enquiry"}
                    <Send className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              </div>
            </form>
          </motion.div>

          {/* Contact Options */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center space-y-6"
          >
            <motion.div 
              className="p-6 rounded-2xl bg-gradient-to-br from-tlp-blue-light to-tlp-purple-light/50 border-2 border-tlp-blue/30 relative overflow-hidden"
              whileHover={{ scale: 1.02, y: -4 }}
            >
              <FloatingStar className="top-3 right-3" size="sm" delay={0.5} />
              
              <h3 className="text-lg font-serif font-semibold mb-3">
                Prefer to Chat?
              </h3>
              <p className="text-muted-foreground mb-4">
                Reach out to us directly on WhatsApp for quick responses to your questions.
              </p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="whatsapp" size="lg" asChild>
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div 
              className="p-6 rounded-2xl bg-gradient-to-br from-tlp-coral-light to-tlp-yellow-light/50 border-2 border-tlp-coral/30 relative overflow-hidden"
              whileHover={{ scale: 1.02, y: -4 }}
            >
              <FloatingStar className="top-3 right-3" size="sm" delay={0.8} />
              
              <h3 className="text-lg font-serif font-semibold mb-3">
                Call Us Directly
              </h3>
              <p className="text-muted-foreground mb-4">
                Speak with us about enrollment, schedules, or any questions you may have.
              </p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="hero-outline" size="lg" asChild>
                  <a href="tel:+919876543210">
                    <Phone className="w-5 h-5 mr-2" />
                    +91 98765 43210
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            <motion.p 
              className="text-sm text-muted-foreground text-center md:text-left px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              ✨ We typically respond within 24 hours during weekdays.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
