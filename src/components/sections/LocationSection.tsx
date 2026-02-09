import { motion } from "framer-motion";
import { MapPin, Calendar, Clock, Users } from "lucide-react";
import { FloatingMask, FloatingNote, FloatingStar, AnimatedBlob, ConfettiDots } from "@/components/decorations/FloatingElements";

const details = [
  {
    icon: MapPin,
    label: "Location",
    value: "Jakhan, Dehradun",
    color: "bg-tlp-coral",
    bgColor: "bg-gradient-to-br from-tlp-coral-light to-tlp-coral/10",
    borderColor: "border-tlp-coral/40",
  },
  {
    icon: Calendar,
    label: "Starting",
    value: "28 February 2026",
    color: "bg-tlp-blue",
    bgColor: "bg-gradient-to-br from-tlp-blue-light to-tlp-blue/10",
    borderColor: "border-tlp-blue/40",
  },
  {
    icon: Clock,
    label: "Schedule",
    value: "Weekend Batches",
    color: "bg-tlp-yellow",
    bgColor: "bg-gradient-to-br from-tlp-yellow-light to-tlp-yellow/10",
    borderColor: "border-tlp-yellow/40",
  },
  {
    icon: Users,
    label: "Ages",
    value: "4–10 Years",
    color: "bg-tlp-purple",
    bgColor: "bg-gradient-to-br from-tlp-purple-light to-tlp-purple/10",
    borderColor: "border-tlp-purple/40",
  },
];

export function LocationSection() {
  return (
    <section id="location" className="section-padding bg-gradient-to-b from-tlp-purple-light/50 via-tlp-blue-light/30 to-background relative overflow-hidden">
      {/* Background decorations */}
      <AnimatedBlob color="blue" size="lg" className="-top-32 right-0" delay={0} />
      <AnimatedBlob color="yellow" size="md" className="bottom-0 -left-20" delay={1.5} />
      
      {/* Floating elements */}
      <FloatingMask className="top-24 left-[8%] hidden md:block" delay={0.5} />
      <FloatingNote className="bottom-28 right-[6%] hidden md:block" delay={1} />
      <FloatingStar className="top-32 right-[15%]" delay={0.3} size="md" />
      <FloatingStar className="bottom-40 left-[20%]" delay={0.9} size="sm" />
      
      {/* Confetti */}
      <ConfettiDots count={10} />

      <div className="container-narrow mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-block text-primary text-sm font-medium uppercase tracking-wider mb-4 px-4 py-2 bg-tlp-blue-light rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            Location & Schedule
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
            Join Us in Dehradun
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our first home is in the heart of Jakhan, Dehradun — a serene, 
            child-friendly environment perfect for creative exploration.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {details.map((detail, index) => (
            <motion.div
              key={detail.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.2 } }}
              className={`p-6 rounded-2xl ${detail.bgColor} text-center shadow-soft hover:shadow-card border-2 ${detail.borderColor} transition-all duration-300`}
            >
              <motion.div 
                className={`w-14 h-14 rounded-xl ${detail.color} mx-auto flex items-center justify-center mb-4 shadow-soft`}
                whileHover={{ rotate: 360, transition: { duration: 0.5 } }}
              >
                <detail.icon className="w-7 h-7 text-primary-foreground" />
              </motion.div>
              <p className="text-sm text-muted-foreground mb-1">{detail.label}</p>
              <p className="text-xl font-serif font-semibold">{detail.value}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 p-6 md:p-8 rounded-2xl bg-gradient-to-r from-tlp-yellow-light via-tlp-coral-light to-tlp-purple-light border-2 border-tlp-coral/30 text-center relative overflow-hidden"
        >
          <FloatingStar className="top-2 left-8" size="sm" delay={0.2} />
          <FloatingStar className="bottom-2 right-8" size="sm" delay={0.7} />
          
          <motion.p 
            className="text-muted-foreground relative z-10"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <span className="font-medium text-foreground">✨ Expansion coming soon:</span>{" "}
            We're planning to bring The Little Performers to more locations across Dehradun and beyond.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
