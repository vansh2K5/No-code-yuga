import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronDown, Sparkles } from "lucide-react";
import heroVideo from "@/assets/grok-video-bd9ae44e-e292-4d86-96e1-0816155aaf52.mp4";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax zoom effect
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] overflow-hidden"
    >
      {/* Background with parallax zoom */}
      <motion.div
        style={{ scale }}
        className="absolute inset-0 z-0"
      >
        <video
          src={heroVideo}
          autoPlay
          muted
          loop
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-hero" />
        {/* Subtle animated gradient behind title */}
        <motion.div
          animate={{
            background: [
              "radial-gradient(circle at 30% 40%, hsl(var(--accent) / 0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 70% 60%, hsl(var(--accent) / 0.15) 0%, transparent 50%)",
              "radial-gradient(circle at 30% 40%, hsl(var(--accent) / 0.1) 0%, transparent 50%)",
            ],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0"
        />
      </motion.div>

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20 z-10" />

      {/* Content */}
      <motion.div
        style={{ opacity, y }}
        className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4"
      >
        {/* Small pixel label */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 border border-accent/50 rounded-sm font-pixel text-[10px] text-accent">
            A 2-DAY NO-CODE EXPERIENCE
          </span>
        </motion.div>

        {/* Big headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="font-pixel text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-6 leading-tight text-glow-gold"
        >
          NO-CODE
          <br />
          YUGA
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="font-serif text-lg md:text-xl text-primary-foreground/90 max-w-2xl mb-8 leading-relaxed"
        >
          Build real products. Compete. Win. No traditional code required.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link to="/event-flow">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-pixel"
            >
              Day 1: Learn
            </motion.button>
          </Link>
          <Link to="/register">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-gold"
            >
              Day 2: Compete & Win
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
