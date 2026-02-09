import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FloatingWand, FloatingCurtain, FloatingStar, AnimatedBlob } from "@/components/decorations/FloatingElements";
import { MaskIcon } from "@/components/icons/TLPIcons";

const faqs = [
  {
    question: "Who is this program for?",
    answer: "The Little Performers is designed for children aged 4–10 years who are curious, creative, or simply need a safe space to express themselves. No prior experience in performing arts is needed — just a willingness to have fun and explore.",
    color: "border-l-tlp-blue",
  },
  {
    question: "What if my child is shy?",
    answer: "Shy children often thrive at TLP! Our approach is gentle and pressure-free. We start with group activities where children can participate at their comfort level, gradually building confidence. Many of our shyest students become our most expressive performers over time.",
    color: "border-l-tlp-coral",
  },
  {
    question: "What if a class is missed?",
    answer: "We understand life happens! If your child misses a class, please inform us in advance. We offer makeup sessions when possible and provide parents with activity summaries so children can stay connected with what the group learned.",
    color: "border-l-tlp-yellow",
  },
  {
    question: "Is this about stage performance?",
    answer: "Not primarily. While we do have gentle showcases where children can share what they've learned, our focus is on the journey — building confidence, communication, and creativity. Showcases are joyful celebrations, never stressful auditions.",
    color: "border-l-tlp-purple",
  },
  {
    question: "What should my child wear?",
    answer: "Comfortable clothing that allows free movement — think stretchy pants or leggings, t-shirts, and bare feet or soft dance shoes. We want children to feel unrestricted as they move, dance, and express themselves.",
    color: "border-l-tlp-blue",
  },
  {
    question: "Is it safe?",
    answer: "Absolutely. Child safety is our top priority. Our space is designed with children in mind, all instructors are trained in child-centric approaches, and we maintain strict supervision protocols. Parents are welcome to observe classes.",
    color: "border-l-tlp-coral",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="section-padding bg-gradient-to-b from-background via-tlp-yellow-light/20 to-tlp-blue-light/30 relative overflow-hidden">
      {/* Background decorations */}
      <AnimatedBlob color="yellow" size="lg" className="-top-20 -right-20" delay={0} />
      <AnimatedBlob color="blue" size="md" className="bottom-20 -left-20" delay={1.5} />
      
      {/* Floating elements */}
      <FloatingWand className="top-20 left-[6%] hidden md:block" delay={0.4} />
      <FloatingCurtain className="bottom-24 right-[8%] hidden md:block" delay={1} />
      <FloatingStar className="top-36 right-[12%]" delay={0.6} size="md" />
      <FloatingStar className="bottom-40 left-[15%]" delay={1.2} size="sm" />
      
      {/* Large decorative mask */}
      <motion.div
        className="absolute top-1/3 right-[5%] opacity-10 hidden lg:block"
        animate={{ rotate: [-5, 5, -5], y: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <MaskIcon className="w-48 h-48" />
      </motion.div>

      <div className="container-narrow mx-auto relative z-10">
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
            FAQs
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
            Questions Parents Ask
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We understand you want the best for your child. Here are answers to 
            the questions parents most commonly ask.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className={`bg-card/80 backdrop-blur-sm rounded-2xl border border-border/50 border-l-4 ${faq.color} px-6 shadow-soft hover:shadow-card transition-all duration-300`}
                >
                  <AccordionTrigger className="text-left font-serif text-lg py-5 hover:no-underline hover:text-primary transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
