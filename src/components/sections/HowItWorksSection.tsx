import { motion } from "framer-motion";
import { Clock, Users, Calendar, Layers } from "lucide-react";
import { FloatingWand, FloatingCurtain, FloatingStar, AnimatedBlob } from "@/components/decorations/FloatingElements";

const steps = [
  {
    icon: Clock,
    title: "60-Minute Guided Class",
    description: "Structured yet playful sessions with acting, music, movement, and storytelling activities.",
    color: "bg-gradient-to-br from-tlp-coral-light to-tlp-coral/20",
    iconColor: "text-tlp-coral",
    borderColor: "border-tlp-coral/40",
  },
  {
    icon: Users,
    title: "20-Minute Supervised Playtime",
    description: "Free play time for social bonding and creative exploration with peers.",
    color: "bg-gradient-to-br from-tlp-blue-light to-tlp-blue/20",
    iconColor: "text-tlp-blue",
    borderColor: "border-tlp-blue/40",
  },
  {
    icon: Layers,
    title: "Small Batches (Max 10 Kids)",
    description: "Personal attention in intimate groups, ensuring every child feels seen and heard.",
    color: "bg-gradient-to-br from-tlp-yellow-light to-tlp-yellow/20",
    iconColor: "text-tlp-yellow",
    borderColor: "border-tlp-yellow/40",
  },
  {
    icon: Calendar,
    title: "2 Classes Per Week",
    description: "Consistent practice builds skills and confidence over time without overwhelming schedules.",
    color: "bg-gradient-to-br from-tlp-purple-light to-tlp-purple/20",
    iconColor: "text-tlp-purple",
    borderColor: "border-tlp-purple/40",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section-padding bg-gradient-to-b from-tlp-purple-light/30 via-background to-tlp-blue-light/30 relative overflow-hidden">
      {/* Background decorations */}
      <AnimatedBlob color="coral" size="lg" className="-top-32 right-0" delay={0} />
      <AnimatedBlob color="blue" size="md" className="bottom-0 -left-20" delay={1.5} />
      
      {/* Floating elements */}
      <FloatingWand className="top-24 left-[5%] hidden md:block" delay={0.3} />
      <FloatingCurtain className="bottom-32 right-[8%] hidden md:block" delay={0.8} />
      <FloatingStar className="top-40 right-[15%]" delay={0.5} size="md" />
      <FloatingStar className="bottom-20 left-[20%]" delay={1.2} size="sm" />

      <div className="container-narrow mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-block text-primary text-sm font-medium uppercase tracking-wider mb-4 px-4 py-2 bg-tlp-coral-light rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            How Classes Work
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
            A Thoughtfully Designed Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every class is crafted to balance structure with creativity, 
            giving children the freedom to explore while building essential skills.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line - hidden on mobile */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-tlp-coral via-tlp-blue to-tlp-purple -translate-x-1/2 rounded-full" />

          <div className="space-y-8 md:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`relative md:flex md:items-center md:gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content Card */}
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <motion.div 
                    className={`p-6 rounded-2xl ${step.color} shadow-soft border-2 ${step.borderColor}`}
                    whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  >
                    <div className={`flex items-center gap-4 mb-4 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                      <motion.div 
                        className="w-12 h-12 rounded-xl bg-card flex items-center justify-center shadow-soft"
                        whileHover={{ rotate: 360, transition: { duration: 0.5 } }}
                      >
                        <step.icon className={`w-6 h-6 ${step.iconColor}`} />
                      </motion.div>
                      <h3 className="text-xl font-serif font-semibold">{step.title}</h3>
                    </div>
                    <p className="text-muted-foreground">{step.description}</p>
                  </motion.div>
                </div>

                {/* Timeline dot */}
                <motion.div 
                  className="hidden md:flex w-10 h-10 rounded-full bg-gradient-to-br from-tlp-coral to-tlp-purple items-center justify-center z-10 shrink-0 shadow-card"
                  whileHover={{ scale: 1.2 }}
                  whileInView={{ scale: [0, 1.2, 1] }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.15 }}
                >
                  <span className="text-primary-foreground font-bold text-sm">{index + 1}</span>
                </motion.div>

                {/* Empty space for alternating layout */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <motion.div 
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-tlp-blue-light via-tlp-purple-light to-tlp-coral-light border border-tlp-purple/30"
            animate={{ 
              boxShadow: ["0 0 0 0 rgba(var(--tlp-purple), 0)", "0 0 20px 5px rgba(var(--tlp-purple), 0.2)", "0 0 0 0 rgba(var(--tlp-purple), 0)"]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.span 
              className="w-3 h-3 rounded-full bg-tlp-purple"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-muted-foreground font-medium">
              Age-appropriate grouping ensures every child learns at their own pace
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
