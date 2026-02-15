import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

const teamMembers: TeamMember[] = [
  {
    name: "Marcus Aurelius",
    role: "Founder & Visionary",
    bio: "Leading the no-code revolution with stoic determination. Believes every student has the power to build without barriers.",
  },
  {
    name: "Ada Lovelace",
    role: "Technical Director",
    bio: "Pioneer of algorithmic thinking, now championing AI-powered development for the next generation of creators.",
  },
  {
    name: "Athena Prometheus",
    role: "Community Lead",
    bio: "Building bridges between wisdom and innovation. Connecting minds across the digital agora.",
  },
  {
    name: "Socrates Redux",
    role: "Education Director",
    bio: "Asking the right questions so students can find their own answers through no-code exploration.",
  },
];

export function TeamCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    {/* Custom animation hook here */}
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % teamMembers.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
  };

  const handleNext = () => {
    setIsAutoPlaying(false);
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % teamMembers.length);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      rotateY: direction > 0 ? 15 : -15,
    }),
    center: {
      x: 0,
      opacity: 1,
      rotateY: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      rotateY: direction < 0 ? 15 : -15,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
      },
    }),
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      {/* Navigation Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 p-2 pixel-border bg-background hover:bg-muted transition-colors"
        aria-label="Previous team member"
      >
        <ChevronLeft className="w-5 h-5 text-foreground" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 p-2 pixel-border bg-background hover:bg-muted transition-colors"
        aria-label="Next team member"
      >
        <ChevronRight className="w-5 h-5 text-foreground" />
      </button>

      {/* Carousel Container */}
      <div className="overflow-hidden perspective-1000 px-8">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={currentIndex}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="stoic-card p-8 md:p-10"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Member indicator */}
            <div className="flex items-center gap-2 mb-6">
              <span className="font-pixel text-[10px] text-accent">
                0{currentIndex + 1}
              </span>
              <div className="flex-1 h-px bg-border" />
              <span className="font-pixel text-[10px] text-muted-foreground">
                0{teamMembers.length}
              </span>
            </div>

            {/* Avatar placeholder */}
            <div className="w-24 h-24 mx-auto mb-6 pixel-border-gold bg-muted flex items-center justify-center">
              <span className="font-pixel text-2xl text-accent">
                {teamMembers[currentIndex].name.charAt(0)}
              </span>
            </div>

            {/* Member info */}
            <h3 className="font-pixel text-sm md:text-base text-foreground mb-2 text-center">
              {teamMembers[currentIndex].name}
            </h3>
            <p className="font-serif text-sm text-accent mb-4 text-center">
              {teamMembers[currentIndex].role}
            </p>
            <p className="font-serif text-base text-muted-foreground text-center leading-relaxed">
              {teamMembers[currentIndex].bio}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots indicator */}
      <div className="flex justify-center gap-2 mt-6">
        {teamMembers.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsAutoPlaying(false);
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={`w-3 h-3 border-2 transition-all duration-300 ${
              index === currentIndex
                ? "bg-accent border-accent"
                : "bg-transparent border-muted-foreground hover:border-accent"
            }`}
            aria-label={`Go to team member ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
