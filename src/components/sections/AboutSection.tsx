import { motion } from "framer-motion";
import { MaskIcon, MusicNoteIcon, CurtainIcon, MagicWandIcon } from "@/components/icons/TLPIcons";
import { FloatingMask, FloatingNote, FloatingStar, AnimatedBlob, ConfettiDots } from "@/components/decorations/FloatingElements";

const features = [
  {
    icon: MaskIcon,
    title: "Acting & Expression",
    description: "Children learn to express emotions and tell stories through movement and voice.",
    bgColor: "bg-tlp-yellow-light",
    borderColor: "border-tlp-yellow/30",
  },
  {
    icon: MusicNoteIcon,
    title: "Music & Rhythm",
    description: "Discover the joy of music through singing, rhythm games, and musical exploration.",
    bgColor: "bg-tlp-coral-light",
    borderColor: "border-tlp-coral/30",
  },
  {
    icon: CurtainIcon,
    title: "Movement & Dance",
    description: "Build body awareness and coordination through creative movement and dance.",
    bgColor: "bg-tlp-purple-light",
    borderColor: "border-tlp-purple/30",
  },
  {
    icon: MagicWandIcon,
    title: "Storytelling",
    description: "Imagination comes alive as children create and perform their own stories.",
    bgColor: "bg-tlp-blue-light",
    borderColor: "border-tlp-blue/30",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="section-padding bg-gradient-to-b from-background via-tlp-cream to-tlp-purple-light/30 relative overflow-hidden">
      {/* Animated background blobs */}
      <AnimatedBlob color="yellow" size="lg" className="-top-20 -left-20" delay={0} />
      <AnimatedBlob color="purple" size="md" className="top-1/3 -right-16" delay={1} />
      <AnimatedBlob color="blue" size="sm" className="bottom-20 left-1/4" delay={2} />
      
      {/* Floating decorative elements */}
      <FloatingMask className="top-16 right-[10%] hidden md:block" delay={0.5} />
      <FloatingNote className="bottom-24 left-[8%] hidden md:block" delay={1} />
      <FloatingStar className="top-32 left-[15%]" delay={0.2} size="sm" />
      <FloatingStar className="top-1/2 right-[5%]" delay={0.8} size="md" />
      <FloatingStar className="bottom-40 right-[20%]" delay={1.5} size="sm" />
      
      {/* Confetti dots scattered around */}
      <ConfettiDots count={12} />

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
            What is TLP?
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
            Musical Theatre for Little Stars
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The Little Performers combines acting, music, movement, and storytelling 
            into a holistic program designed to build confidence, communication, and 
            creativity — without any performance pressure.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`group p-6 rounded-2xl ${feature.bgColor} shadow-soft hover:shadow-card transition-all duration-300 border-2 ${feature.borderColor}`}
            >
              <motion.div 
                className="w-16 h-16 rounded-xl bg-card flex items-center justify-center mb-5 shadow-soft"
                whileHover={{ rotate: [0, -5, 5, 0], transition: { duration: 0.5 } }}
              >
                <feature.icon className="w-10 h-10" />
              </motion.div>
              <h3 className="text-lg font-serif font-semibold mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 p-8 md:p-12 rounded-3xl bg-gradient-to-r from-tlp-purple-light via-tlp-blue-light to-tlp-yellow-light text-center relative overflow-hidden border-2 border-tlp-purple/20"
        >
          {/* Decorative stars in quote box */}
          <FloatingStar className="top-4 left-8" size="sm" delay={0} />
          <FloatingStar className="bottom-4 right-8" size="sm" delay={0.5} />
          
          <p className="text-lg md:text-xl text-secondary-foreground font-medium max-w-3xl mx-auto relative z-10">
            "Our approach is rooted in child psychology — we believe every child 
            has a voice worth hearing. We're here to nurture that voice, not 
            force it onto a stage."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
