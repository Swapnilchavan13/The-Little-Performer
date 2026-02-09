import { motion } from "framer-motion";
import { Sprout, Sun, Star, Check } from "lucide-react";
import { FloatingMask, FloatingNote, FloatingStar, AnimatedBlob, ConfettiDots } from "@/components/decorations/FloatingElements";

const levels = [
  {
    icon: Sprout,
    level: "Level 1",
    title: "Foundation",
    tagline: "Comfort, expression, routine",
    description: "Children settle into the program, build trust with peers and instructors, and begin exploring basic expression.",
    outcomes: [
      "Comfortable in group settings",
      "Basic rhythm and movement awareness",
      "Beginning voice and body expression",
      "Established class routine",
    ],
    color: "border-tlp-blue",
    bgColor: "bg-gradient-to-br from-tlp-blue-light to-tlp-blue/10",
    iconBg: "bg-gradient-to-br from-tlp-blue to-tlp-purple",
    accentColor: "text-tlp-blue",
  },
  {
    icon: Sun,
    level: "Level 2",
    title: "Confidence & Communication",
    tagline: "Voice, emotions, teamwork",
    description: "Building on foundations, children develop stronger communication skills and learn to work together creatively.",
    outcomes: [
      "Clear vocal expression",
      "Emotional awareness and portrayal",
      "Collaborative storytelling",
      "Improved focus and listening",
    ],
    color: "border-tlp-yellow",
    bgColor: "bg-gradient-to-br from-tlp-yellow-light to-tlp-yellow/10",
    iconBg: "bg-gradient-to-br from-tlp-yellow to-tlp-coral",
    featured: true,
    accentColor: "text-tlp-yellow",
  },
  {
    icon: Star,
    level: "Level 3",
    title: "Performance & Showcase",
    tagline: "Storytelling, stage awareness, joyful presentation",
    description: "Children bring together all their skills to create and share stories with confidence and joy.",
    outcomes: [
      "Stage presence and awareness",
      "Complete story creation and performance",
      "Leadership and initiative",
      "Joyful, pressure-free presentations",
    ],
    color: "border-tlp-coral",
    bgColor: "bg-gradient-to-br from-tlp-coral-light to-tlp-coral/10",
    iconBg: "bg-gradient-to-br from-tlp-coral to-tlp-purple",
    accentColor: "text-tlp-coral",
  },
];

export function LevelsSection() {
  return (
    <section id="levels" className="section-padding bg-gradient-to-b from-tlp-blue-light/30 via-tlp-yellow-light/20 to-tlp-coral-light/30 relative overflow-hidden">
      {/* Animated background */}
      <AnimatedBlob color="yellow" size="lg" className="-top-20 left-1/4" delay={0} />
      <AnimatedBlob color="coral" size="md" className="bottom-20 -right-20" delay={1} />
      <AnimatedBlob color="purple" size="sm" className="top-1/2 -left-10" delay={2} />
      
      {/* Floating elements */}
      <FloatingMask className="top-20 right-[12%] hidden md:block" delay={0.2} />
      <FloatingNote className="bottom-32 left-[10%] hidden md:block" delay={0.7} />
      <FloatingStar className="top-36 left-[8%]" delay={0.4} size="md" />
      <FloatingStar className="bottom-48 right-[15%]" delay={1.1} size="sm" />
      
      {/* Confetti */}
      <ConfettiDots count={10} />

      <div className="container-wide mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-block text-primary text-sm font-medium uppercase tracking-wider mb-4 px-4 py-2 bg-tlp-yellow-light rounded-full"
            whileHover={{ scale: 1.05 }}
          >
            Our Learning Levels
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
            A Journey of Growth
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Each child progresses at their own pace through our three-level journey, 
            building skills and confidence along the way.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {levels.map((level, index) => (
            <motion.div
              key={level.level}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`relative p-8 rounded-3xl ${level.bgColor} border-3 ${level.color} shadow-soft hover:shadow-card transition-all duration-300 ${
                level.featured ? "md:-translate-y-4 ring-2 ring-tlp-yellow/50" : ""
              }`}
            >
              {level.featured && (
                <motion.div 
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-tlp-yellow to-tlp-coral text-card-foreground text-sm font-medium shadow-card"
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  ⭐ Most Popular
                </motion.div>
              )}

              <motion.div 
                className={`w-16 h-16 rounded-2xl ${level.iconBg} flex items-center justify-center mb-6 shadow-card`}
                whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
              >
                <level.icon className="w-8 h-8 text-primary-foreground" />
              </motion.div>

              <span className={`text-sm font-medium ${level.accentColor} uppercase tracking-wider`}>
                {level.level}
              </span>
              <h3 className="text-2xl font-serif font-semibold mt-1 mb-2">
                {level.title}
              </h3>
              <p className={`${level.accentColor} font-medium mb-4`}>{level.tagline}</p>
              <p className="text-muted-foreground mb-6">{level.description}</p>

              <div className="p-4 rounded-xl bg-card/80 backdrop-blur-sm border border-border/50">
                <p className="text-sm font-medium text-foreground mb-3">
                  Parent-Visible Outcomes:
                </p>
                <ul className="space-y-2">
                  {level.outcomes.map((outcome) => (
                    <motion.li 
                      key={outcome} 
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                      whileHover={{ x: 4 }}
                    >
                      <Check className={`w-4 h-4 ${level.accentColor} shrink-0 mt-0.5`} />
                      {outcome}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
