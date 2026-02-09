import { motion } from "framer-motion";
import { Globe, Brain, Heart, Users, Film, Shield } from "lucide-react";
import { FloatingWand, FloatingCurtain, FloatingStar, AnimatedBlob } from "@/components/decorations/FloatingElements";

const differentiators = [
  {
    icon: Globe,
    title: "Globally Inspired",
    description: "Performing arts model inspired by leading international programs, adapted for Indian children.",
    color: "bg-tlp-blue",
    bgColor: "bg-tlp-blue-light",
  },
  {
    icon: Brain,
    title: "Child Psychology–Aligned",
    description: "Session durations and activities designed based on children's attention spans and developmental needs.",
    color: "bg-tlp-purple",
    bgColor: "bg-tlp-purple-light",
  },
  {
    icon: Heart,
    title: "Confidence, Not Pressure",
    description: "We focus on building self-expression and joy — not stage fright or performance anxiety.",
    color: "bg-tlp-coral",
    bgColor: "bg-tlp-coral-light",
  },
  {
    icon: Users,
    title: "Personal Attention",
    description: "Small groups of max 10 children ensure every child feels seen, heard, and supported.",
    color: "bg-tlp-yellow",
    bgColor: "bg-tlp-yellow-light",
  },
  {
    icon: Film,
    title: "Media Industry Roots",
    description: "Founded by professionals with deep roots in Mumbai's film industry, bringing authentic storytelling expertise.",
    color: "bg-tlp-purple",
    bgColor: "bg-tlp-purple-light",
  },
  {
    icon: Shield,
    title: "Safe & Nurturing",
    description: "A carefully designed environment where children feel comfortable to explore and express themselves.",
    color: "bg-tlp-blue",
    bgColor: "bg-tlp-blue-light",
  },
];

export function WhyTLPSection() {
  return (
    <section id="why-tlp" className="section-padding bg-gradient-to-b from-tlp-coral-light/30 via-background to-tlp-purple-light/30 relative overflow-hidden">
      {/* Background decorations */}
      <AnimatedBlob color="purple" size="lg" className="-top-20 -right-20" delay={0} />
      <AnimatedBlob color="coral" size="md" className="bottom-0 left-0" delay={1.5} />
      <AnimatedBlob color="yellow" size="sm" className="top-1/3 left-1/4" delay={2.5} />
      
      {/* Floating elements */}
      <FloatingWand className="top-28 left-[6%] hidden md:block" delay={0.4} />
      <FloatingCurtain className="bottom-24 right-[10%] hidden md:block" delay={1} />
      <FloatingStar className="top-20 right-[20%]" delay={0.6} size="md" />
      <FloatingStar className="bottom-36 left-[15%]" delay={1.3} size="sm" />
      <FloatingStar className="top-1/2 right-[8%]" delay={0.9} size="sm" />

      <div className="container-wide mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-block text-primary text-sm font-medium uppercase tracking-wider mb-4 px-4 py-2 bg-tlp-purple-light rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            Why TLP is Different
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
            Built With Intention
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every aspect of The Little Performers has been thoughtfully designed 
            with your child's wellbeing and development in mind.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentiators.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`group p-6 rounded-2xl ${item.bgColor} shadow-soft hover:shadow-card transition-all duration-300 border border-border/30`}
            >
              <div className="flex items-start gap-4">
                <motion.div 
                  className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center shrink-0 shadow-soft`}
                  whileHover={{ rotate: 360, transition: { duration: 0.5 } }}
                >
                  <item.icon className="w-6 h-6 text-primary-foreground" />
                </motion.div>
                <div>
                  <h3 className="text-lg font-serif font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
