import { motion } from "framer-motion";
import { MaskIcon, MusicNoteIcon, CurtainIcon, MagicWandIcon } from "@/components/icons/TLPIcons";
import { Star } from "lucide-react";

interface FloatingElementProps {
  className?: string;
  delay?: number;
  duration?: number;
}

// Floating mask that gently bobs up and down
export function FloatingMask({ className = "", delay = 0, duration = 4 }: FloatingElementProps) {
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      animate={{
        y: [0, -12, 0],
        rotate: [-3, 3, -3],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <MaskIcon className="w-12 h-12 md:w-16 md:h-16 opacity-60" />
    </motion.div>
  );
}

// Floating music note with gentle rotation
export function FloatingNote({ className = "", delay = 0, duration = 3.5 }: FloatingElementProps) {
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      animate={{
        y: [0, -15, 0],
        x: [0, 5, 0],
        rotate: [-5, 5, -5],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <MusicNoteIcon className="w-10 h-10 md:w-14 md:h-14 opacity-50" />
    </motion.div>
  );
}

// Floating curtain that sways
export function FloatingCurtain({ className = "", delay = 0, duration = 5 }: FloatingElementProps) {
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      animate={{
        rotate: [-2, 2, -2],
        scale: [1, 1.02, 1],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <CurtainIcon className="w-14 h-14 md:w-20 md:h-20 opacity-40" />
    </motion.div>
  );
}

// Floating wand with sparkle effect
export function FloatingWand({ className = "", delay = 0, duration = 4 }: FloatingElementProps) {
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      animate={{
        y: [0, -8, 0],
        rotate: [0, 15, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <MagicWandIcon className="w-10 h-10 md:w-14 md:h-14 opacity-50" />
    </motion.div>
  );
}

// Floating star that twinkles
export function FloatingStar({ className = "", delay = 0, duration = 2.5, size = "md" }: FloatingElementProps & { size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "w-4 h-4 md:w-6 md:h-6",
    md: "w-6 h-6 md:w-8 md:h-8",
    lg: "w-8 h-8 md:w-12 md:h-12",
  };
  
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      animate={{
        scale: [1, 1.3, 1],
        opacity: [0.4, 0.8, 0.4],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <Star className={`${sizeClasses[size]} text-tlp-yellow fill-tlp-yellow`} />
    </motion.div>
  );
}

// Animated circle/blob decoration
interface BlobProps {
  className?: string;
  color?: "blue" | "yellow" | "coral" | "purple";
  size?: "sm" | "md" | "lg";
  delay?: number;
}

export function AnimatedBlob({ className = "", color = "blue", size = "md", delay = 0 }: BlobProps) {
  const colorClasses = {
    blue: "bg-tlp-blue/20",
    yellow: "bg-tlp-yellow/25",
    coral: "bg-tlp-coral/20",
    purple: "bg-tlp-purple/20",
  };
  
  const sizeClasses = {
    sm: "w-24 h-24 md:w-32 md:h-32",
    md: "w-40 h-40 md:w-56 md:h-56",
    lg: "w-56 h-56 md:w-80 md:h-80",
  };
  
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl pointer-events-none ${colorClasses[color]} ${sizeClasses[size]} ${className}`}
      animate={{
        scale: [1, 1.1, 1],
        opacity: [0.5, 0.7, 0.5],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

// Confetti-like dots decoration
interface ConfettiDotsProps {
  className?: string;
  count?: number;
}

export function ConfettiDots({ className = "", count = 8 }: ConfettiDotsProps) {
  const colors = ["bg-tlp-blue", "bg-tlp-yellow", "bg-tlp-coral", "bg-tlp-purple"];
  const dots = Array.from({ length: count }, (_, i) => ({
    id: i,
    color: colors[i % colors.length],
    left: `${10 + (i * 80) / count + Math.random() * 10}%`,
    top: `${10 + Math.random() * 80}%`,
    size: Math.random() > 0.5 ? "w-2 h-2" : "w-3 h-3",
    delay: i * 0.3,
  }));
  
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {dots.map((dot) => (
        <motion.div
          key={dot.id}
          className={`absolute rounded-full ${dot.color} ${dot.size} opacity-60`}
          style={{ left: dot.left, top: dot.top }}
          animate={{
            y: [0, -10, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: dot.delay,
          }}
        />
      ))}
    </div>
  );
}

// Wavy line decoration
export function WavyDivider({ className = "", color = "primary" }: { className?: string; color?: "primary" | "yellow" | "coral" | "purple" }) {
  const colorClasses = {
    primary: "text-primary/30",
    yellow: "text-tlp-yellow/40",
    coral: "text-tlp-coral/40",
    purple: "text-tlp-purple/40",
  };
  
  return (
    <svg
      className={`w-full h-8 md:h-12 ${colorClasses[color]} ${className}`}
      viewBox="0 0 1200 50"
      preserveAspectRatio="none"
    >
      <motion.path
        d="M0,25 Q150,0 300,25 T600,25 T900,25 T1200,25 L1200,50 L0,50 Z"
        fill="currentColor"
        animate={{
          d: [
            "M0,25 Q150,0 300,25 T600,25 T900,25 T1200,25 L1200,50 L0,50 Z",
            "M0,25 Q150,50 300,25 T600,25 T900,25 T1200,25 L1200,50 L0,50 Z",
            "M0,25 Q150,0 300,25 T600,25 T900,25 T1200,25 L1200,50 L0,50 Z",
          ],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </svg>
  );
}
