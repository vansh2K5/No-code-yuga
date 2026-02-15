import { motion } from "framer-motion";
import { HeroSection } from "@/components/HeroSection";
import { FAQSection } from "@/components/FAQSection";
import { PageTransition, childVariants } from "@/components/PageTransition";
import { Link } from "react-router-dom";
import { ArrowRight, Zap, Users, Trophy, Brain } from "lucide-react";
import terreach from "@/assets/terreach.mp4";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Creation",
    description: "Harness cutting-edge AI tools to build apps without traditional coding.",
  },
  {
    icon: Users,
    title: "Network & Connect",
    description: "Meet industry mentors, sponsors, and fellow innovators.",
  },
  {
    icon: Trophy,
    title: "Compete & Win",
    description: "Showcase your creativity and compete for recognition and prizes.",
  },
  {
    icon: Zap,
    title: "Learn & Grow",
    description: "Develop skills in no-code development and AI-driven workflows.",
  },
];

const Index = () => {
  return (
    <PageTransition>
      <div className="absolute inset-0 grid-pattern opacity-10" />

      {/* Hero Section */}
      <HeroSection />

      {/* What Is No-Code Yuga? */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              variants={childVariants}
              initial="initial"
              whileInView="enter"
              viewport={{ once: true }}
            >
              <span className="page-label">
                THE EXPERIENCE
              </span>
              <h2 className="font-pixel text-xl md:text-2xl text-foreground mb-6">
                WHAT IS NO-CODE YUGA?
              </h2>
              <p className="font-serif text-muted-foreground leading-relaxed mb-6">
                No-Code Yuga is a two-day experience. Day one is about learning and exposure — workshops, speakers, tools. Day two is the arena — a no-code competition where ideas become products.
              </p>
              <Link to="/event-flow">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-pixel flex items-center gap-2"
                >
                  Learn More
                  <ArrowRight size={14} />
                </motion.button>
              </Link>
            </motion.div>

            <motion.div
              variants={childVariants}
              initial="initial"
              whileInView="enter"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                "Learn with AI & No-Code",
                "Build Without Coding",
                "Compete with Real Ideas",
                "Win & Get Recognized"
              ].map((card, index) => (
                <motion.div
                  key={card}
                  whileHover={{ y: -2, transition: { duration: 0.2 } }}
                  className="bg-card border-2 border-primary shadow-pixel p-6"
                >
                  <h3 className="font-pixel text-[10px] text-foreground mb-2">
                    {card}
                  </h3>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Event Flow Timeline */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <video
            src={terreach}
            autoPlay
            muted
            loop
            className="w-full h-full object-cover"
            style={{ imageRendering: "pixelated", filter: "blur(2px)" }}
          />
          {/* Darker overlay for better legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/65 to-black/80" />
        </div>
        {/* Warm grid overlay */}
        <div className="absolute inset-0 grid-pattern opacity-25" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="page-label text-primary-foreground">
              THE JOURNEY
            </span>
            <h2 className="font-pixel text-xl md:text-2xl text-primary-foreground mb-4">
              EVENT FLOW
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-accent md:-translate-x-px" />

              {[
                {
                  day: "DAY 01",
                  title: "THE WORKSHOP",
                  description: "Talks by builders & creators. Hands-on no-code tools. Idea framing & mentorship. Zero pressure, pure learning.",
                  icon: "🎓",
                },
                {
                  day: "DAY 02",
                  title: "THE ARENA",
                  description: "Live competition. Teams or solo. Build → Present → Win. Judging + rewards.",
                  icon: "⚔️",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.day}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className={`relative flex flex-col md:flex-row gap-4 mb-12 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`flex-1 ml-12 md:ml-0 ${
                      index % 2 === 0
                        ? "md:text-right md:pr-20" // push DAY 01 card further right
                        : "md:pl-12"
                    }`}
                  >
                    <span className="font-pixel text-[8px] text-accent">
                      {item.day}
                    </span>
                    <h3 className="font-pixel text-lg text-primary-foreground mt-1 mb-2">
                      {item.title}
                    </h3>
                    <p className="font-serif text-sm text-primary-foreground/80">
                      {item.description}
                    </p>
                  </div>

                  {/* Icon in pixel frame */}
                  <div className="absolute left-4 md:left-1/2 top-0 w-8 h-8 pixel-border-gold bg-background flex items-center justify-center -translate-x-1/2">
                    <span className="text-sm">{item.icon}</span>
                  </div>

                  {/* Spacer */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why It Matters */}
      <section className="py-20 bg-muted/40">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="page-label">
                THE PHILOSOPHY
              </span>
              <h2 className="font-pixel text-lg md:text-xl text-foreground mb-10">
                WHY IT MATTERS
              </h2>

              {/* Wisdom quote card */}
              <blockquote className="wisdom-card px-8 py-10 md:px-16 md:py-12 mb-10">
                <p className="font-serif text-lg md:text-xl text-muted-foreground/90 italic leading-relaxed">
                  "The future does not belong to those who code the fastest, but to those who think the clearest."
                </p>
                <footer className="mt-6 font-pixel text-[10px] tracking-[0.3em] text-accent uppercase">
                   THE WISDOM
                </footer>
              </blockquote>

              {/* Reasons chips */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  "No-Code is the new literacy",
                  "AI removes entry barriers",
                  "Students deserve a real platform"
                ].map((reason, index) => (
                  <motion.div
                    key={reason}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="wisdom-chip px-6 py-6 flex items-center justify-center"
                  >
                    <p className="font-serif text-sm md:text-base text-muted-foreground/90">
                      {reason}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-pixel text-3xl md:text-4xl text-primary-foreground mb-6">
              READY TO ENTER THE ARENA?
            </h2>
            <p className="font-serif text-primary-foreground/80 max-w-xl mx-auto mb-8">
              Take your first step into the world of no-code innovation.
            </p>
            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-gold"
              >
                Register Now
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />
    </PageTransition>
  );
};

export default Index;
