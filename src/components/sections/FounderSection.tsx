import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { FloatingWand, FloatingStar, AnimatedBlob, ConfettiDots } from "@/components/decorations/FloatingElements";
import { MaskIcon } from "@/components/icons/TLPIcons";

export function FounderSection() {
  return (
    <section className="section-padding bg-gradient-to-br from-tlp-coral-light/60 via-tlp-yellow-light/40 to-tlp-purple-light/50 relative overflow-hidden">
      {/* Background decorations */}
      <AnimatedBlob color="coral" size="lg" className="-top-20 -left-20" delay={0} />
      <AnimatedBlob color="purple" size="md" className="bottom-0 right-0" delay={1.5} />
      
      {/* Floating elements */}
      <FloatingWand className="top-16 right-[10%] hidden md:block" delay={0.4} />
      <FloatingStar className="top-32 left-[8%]" delay={0.2} size="lg" />
      <FloatingStar className="bottom-24 right-[15%]" delay={0.8} size="md" />
      <FloatingStar className="top-1/2 left-[5%]" delay={1.4} size="sm" />
      
      {/* Confetti */}
      <ConfettiDots count={10} />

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
            Meet the Founder
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif">
            From Mumbai to Dehradun
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-center">
          {/* Photo placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <motion.div 
              className="relative aspect-[4/5] rounded-3xl bg-gradient-to-br from-tlp-blue-light via-tlp-purple-light to-tlp-yellow-light overflow-hidden shadow-card border-2 border-tlp-purple/30"
              whileHover={{ scale: 1.02 }}
            >
              {/* Decorative floating mask */}
              <motion.div
                className="absolute top-6 right-6"
                animate={{ rotate: [-5, 5, -5], y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <MaskIcon className="w-12 h-12 opacity-60" />
              </motion.div>
              
              {/* Placeholder avatar */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  className="w-28 h-28 rounded-full bg-gradient-to-br from-tlp-coral to-tlp-purple flex items-center justify-center shadow-card"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <span className="text-5xl font-serif text-primary-foreground">F</span>
                </motion.div>
              </div>
              
              {/* Stars decoration */}
              <FloatingStar className="top-1/4 left-8" size="sm" delay={0.3} />
              <FloatingStar className="bottom-1/3 right-10" size="sm" delay={0.9} />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-card/90 via-card/70 to-transparent">
                <p className="text-sm text-muted-foreground font-medium">Founder Photo Coming Soon</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-3"
          >
            <motion.div
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <Quote className="w-12 h-12 text-tlp-coral/50 mb-6" />
            </motion.div>
            
            <p className="text-lg md:text-xl text-foreground leading-relaxed mb-6">
              With over a decade in Mumbai's media and film industry, I've witnessed 
              the transformative power of storytelling. But what truly moves me is 
              watching children discover their voice — that magical moment when a 
              shy child first speaks up, or when a story comes alive through their eyes.
            </p>
            
            <p className="text-muted-foreground leading-relaxed mb-8">
              The Little Performers was born from a simple belief: every child has 
              something extraordinary to express. Our role isn't to create performers; 
              it's to create confident, creative individuals who know their voice matters.
            </p>

            <motion.div 
              className="flex items-center gap-4 p-4 rounded-2xl bg-card/80 backdrop-blur-sm border border-border/50 shadow-soft"
              whileHover={{ x: 4 }}
            >
              <motion.div 
                className="w-14 h-14 rounded-full bg-gradient-to-br from-tlp-yellow to-tlp-coral flex items-center justify-center"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <span className="text-xl font-serif text-primary-foreground">✦</span>
              </motion.div>
              <div>
                <p className="font-serif font-semibold text-lg">Founder's Name</p>
                <p className="text-muted-foreground text-sm">
                  Founder, The Little Performers
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
