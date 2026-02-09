import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-illustration.png";

// Floating musical note component
function FloatingNote({ delay, x, y, color }: { delay: number; x: number; y: number; color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 0, scale: 0 }}
      animate={{ 
        opacity: [0, 1, 1, 0],
        y: [0, -40, -80, -120],
        scale: [0, 1, 1, 0.5],
        x: [0, x * 0.3, x * 0.6, x],
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        repeatDelay: 1,
        ease: "easeOut",
      }}
      className="absolute pointer-events-none"
      style={{ left: "35%", bottom: "40%" }}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path 
          d="M9 18V5l12-2v13" 
          stroke={color}
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        <circle cx="6" cy="18" r="3" fill={color} />
        <circle cx="18" cy="16" r="3" fill={color} />
      </svg>
    </motion.div>
  );
}

// Spotlight beam animation
function SpotlightBeam() {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
    >
      <motion.div
        className="absolute w-32 h-full"
        style={{
          background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 50%, transparent 100%)",
          top: 0,
        }}
        animate={{
          left: ["-20%", "120%"],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatDelay: 3,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  );
}

// Animated star/sparkle
function Sparkle({ delay, x, y }: { delay: number; x: string; y: string }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0, 1.2, 0],
        rotate: [0, 180],
      }}
      transition={{
        duration: 2,
        delay,
        repeat: Infinity,
        repeatDelay: 2,
      }}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path 
          d="M8 0L9.5 6.5L16 8L9.5 9.5L8 16L6.5 9.5L0 8L6.5 6.5L8 0Z" 
          fill="hsl(var(--tlp-yellow))"
        />
      </svg>
    </motion.div>
  );
}

export function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center gradient-hero overflow-hidden pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-tlp-blue-light blur-3xl" />
        <div className="absolute bottom-32 right-20 w-48 h-48 rounded-full bg-tlp-purple-light blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-40 h-40 rounded-full bg-tlp-yellow-light blur-3xl" />
      </div>

      <div className="container-wide mx-auto px-5 md:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Enrollment Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tlp-blue-light text-tlp-blue text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-tlp-blue animate-pulse" />
            Now enrolling for February 2026
          </motion.div>

          {/* Hero Image - Now between badge and headline */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            className="relative w-full max-w-2xl mb-8"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-hover">
              {/* Main image with subtle floating animation */}
              <motion.img
                src={heroImage}
                alt="Children joyfully performing on stage - singing, dancing, and playing instruments"
                className="w-full h-auto"
                animate={{
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              
              {/* Spotlight beam animation */}
              <SpotlightBeam />
              
              {/* Musical notes floating from guitar area */}
              <FloatingNote delay={0} x={30} y={-80} color="hsl(var(--tlp-coral))" />
              <FloatingNote delay={1} x={-20} y={-60} color="hsl(var(--tlp-blue))" />
              <FloatingNote delay={2} x={40} y={-100} color="hsl(var(--tlp-yellow))" />
              <FloatingNote delay={1.5} x={-30} y={-70} color="hsl(var(--tlp-purple))" />
              
              {/* Sparkle effects */}
              <Sparkle delay={0.5} x="20%" y="30%" />
              <Sparkle delay={1.5} x="70%" y="20%" />
              <Sparkle delay={2.5} x="85%" y="50%" />
              <Sparkle delay={3.5} x="15%" y="60%" />
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/10 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* Info Badges - Now outside the image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-8"
          >
            <div className="bg-card rounded-2xl px-5 py-3 shadow-card flex items-center gap-3">
              <div className="text-2xl font-serif font-semibold text-tlp-blue">4-10</div>
              <div className="text-sm text-muted-foreground">Years Old</div>
            </div>
            <div className="bg-card rounded-2xl px-5 py-3 shadow-card flex items-center gap-3">
              <div className="text-2xl font-serif font-semibold text-tlp-purple">Small</div>
              <div className="text-sm text-muted-foreground">Batches of 10</div>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight mb-6 max-w-4xl"
          >
            Where children discover{" "}
            <span className="text-tlp-blue">confidence</span> through music,
            movement & storytelling.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl"
          >
            A joyful musical theatre program for children aged 4–10 years.
            Building creativity, communication, and self-expression in a safe,
            nurturing space.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button variant="hero" size="xl" asChild>
              <a href="#enquire">Enquire / Register</a>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <a href="#how-it-works">
                How It Works
                <ArrowDown className="w-5 h-5 ml-2" />
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
