import { motion } from "framer-motion";
import { MessageSquare } from "lucide-react";
import { FloatingMask, FloatingNote, FloatingStar, AnimatedBlob, ConfettiDots } from "@/components/decorations/FloatingElements";

export function TestimonialsSection() {
  return (
    <section className="section-padding bg-gradient-to-br from-tlp-blue-light/50 via-tlp-purple-light/40 to-tlp-coral-light/50 relative overflow-hidden">
      {/* Background decorations */}
      <AnimatedBlob color="purple" size="lg" className="-top-32 left-1/4" delay={0} />
      <AnimatedBlob color="coral" size="md" className="bottom-0 -right-20" delay={1.5} />
      
      {/* Floating elements */}
      <FloatingMask className="top-16 right-[10%] hidden md:block" delay={0.3} />
      <FloatingNote className="bottom-20 left-[8%] hidden md:block" delay={0.8} />
      <FloatingStar className="top-28 left-[15%]" delay={0.5} size="lg" />
      <FloatingStar className="bottom-32 right-[18%]" delay={1.1} size="md" />
      <FloatingStar className="top-1/2 left-[5%]" delay={0.7} size="sm" />
      
      {/* Confetti */}
      <ConfettiDots count={12} />

      <div className="container-narrow mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.span 
            className="inline-block text-primary text-sm font-medium uppercase tracking-wider mb-4 px-4 py-2 bg-tlp-purple-light rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            Testimonials
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
            What Parents Say
          </h2>
          
          <motion.div 
            className="max-w-2xl mx-auto p-8 md:p-12 rounded-3xl bg-card/80 backdrop-blur-sm shadow-card border-2 border-tlp-purple/30 relative overflow-hidden"
            whileHover={{ scale: 1.01 }}
          >
            {/* Decorative stars inside card */}
            <FloatingStar className="top-4 left-6" size="sm" delay={0.2} />
            <FloatingStar className="top-4 right-6" size="sm" delay={0.6} />
            <FloatingStar className="bottom-4 left-1/4" size="sm" delay={1} />
            
            <motion.div
              animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <MessageSquare className="w-12 h-12 text-tlp-purple mx-auto mb-6" />
            </motion.div>
            <p className="text-xl font-serif text-foreground italic mb-4">
              "Parent testimonials coming soon"
            </p>
            <p className="text-muted-foreground text-sm">
              We're just getting started, and we can't wait to share the 
              beautiful experiences our families will have with TLP.
            </p>
          </motion.div>

          {/* Placeholder for future testimonials */}
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {[
              { color: "border-tlp-blue/40", bg: "bg-tlp-blue-light/50" },
              { color: "border-tlp-yellow/40", bg: "bg-tlp-yellow-light/50" },
              { color: "border-tlp-coral/40", bg: "bg-tlp-coral-light/50" },
            ].map((style, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 0.6, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ opacity: 0.8, y: -4 }}
                className={`p-6 rounded-2xl ${style.bg} border-2 border-dashed ${style.color} backdrop-blur-sm`}
              >
                <div className="h-4 w-3/4 bg-foreground/10 rounded mb-3" />
                <div className="h-3 w-full bg-foreground/5 rounded mb-2" />
                <div className="h-3 w-5/6 bg-foreground/5 rounded mb-4" />
                <div className="flex items-center gap-3">
                  <motion.div 
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-tlp-blue/30 to-tlp-purple/30"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                  />
                  <div>
                    <div className="h-3 w-20 bg-foreground/10 rounded mb-1" />
                    <div className="h-2 w-16 bg-foreground/5 rounded" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
