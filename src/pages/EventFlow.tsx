import { motion } from "framer-motion";
import { PageTransition, childVariants } from "@/components/PageTransition";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock, Zap, Target, Trophy } from "lucide-react";
import eventFlowBg from "@/assets/WhatsApp Image 2026-02-08 at 7.00.23 PM.jpeg";

const eventFlow = [
  {
    day: "DAY 01",
    title: "THE WORKSHOP",
    subtitle: "Learning & Exposure",
    description: "Zero pressure, pure learning. Build foundational skills and explore no-code possibilities.",
    activities: [
      "Talks by builders & creators from leading no-code platforms",
      "Hands-on workshops with premium AI & no-code tools",
      "Idea framing and design thinking sessions",
      "Mentorship rounds with industry professionals",
      "Networking with fellow innovators",
    ],
    icon: Zap,
    color: "text-cyan-glow",
  },
  {
    day: "DAY 02",
    title: "THE ARENA",
    subtitle: "Competition & Creation",
    description: "The live competition where ideas become functional products in 48 hours.",
    activities: [
      "Live competition kickoff with problem statements",
      "Intensive 48-hour build sprint using no-code tools",
      "Team or solo participation options",
      "Real-time mentorship and support",
      "Presentations to judges and audience",
      "Awards ceremony and prize distribution",
    ],
    icon: Trophy,
    color: "text-accent",
  },
];

const EventFlow = () => {
  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-32 pb-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            variants={childVariants}
            initial="initial"
            animate="enter"
            className="max-w-3xl"
          >
            <span className="page-label">
              PAGE 03 • EVENT FLOW
            </span>
            <h1 className="font-pixel text-2xl md:text-3xl text-foreground mb-6">
              THE TWO-DAY<br />JOURNEY
            </h1>
            <p className="font-serif text-lg text-muted-foreground leading-relaxed">
              A transformative experience that blends learning with competition.
              Two days that change how you think about building digital products.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Event Flow Timeline */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={eventFlowBg} alt="Event Flow Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-card/50 to-card/80" />
          <div className="absolute inset-0 grid-pattern opacity-10" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto space-y-16">
            {eventFlow.map((day, index) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-card border-2 border-primary shadow-pixel p-8 md:p-12"
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <day.icon className={`w-12 h-12 ${day.color}`} />
                      <div>
                        <span className="font-pixel text-[10px] text-accent">
                          {day.day}
                        </span>
                        <h2 className="font-pixel text-xl text-foreground">
                          {day.title}
                        </h2>
                        <p className="font-serif text-sm text-accent">
                          {day.subtitle}
                        </p>
                      </div>
                    </div>
                    <p className="font-serif text-muted-foreground leading-relaxed mb-6">
                      {day.description}
                    </p>
                    <ul className="space-y-3">
                      {day.activities.map((activity, aIndex) => (
                        <li
                          key={aIndex}
                          className="flex items-start gap-0 font-serif text-sm text-muted-foreground"
                        >
                          <span className="font-pixel text-[8px] text-accent mt-1">
                            ▸
                          </span>
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>

                {/* Visual Placeholder */}
                <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="marble-bg pixel-border-gold p-8 text-center"
                  >
                    {/* Custom animation hook here */}
                    <div className="w-32 h-32 mx-auto mb-4 pixel-border bg-accent/10 flex items-center justify-center">
                      <day.icon className="w-16 h-16 text-accent" />
                    </div>
                    <p className="font-pixel text-xs text-accent">
                      {day.day} VISUAL
                    </p>
                    <p className="font-serif text-sm text-muted-foreground mt-2">
                      {/* Replace with event visuals */}
                      Interactive timeline animation
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="page-label">
              WHY TWO DAYS?
            </span>
            <h2 className="font-pixel text-lg md:text-xl text-foreground mb-4">
              BALANCED EXPERIENCE
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: Target,
                title: "Learn First",
                desc: "Master tools before competing",
              },
              {
                icon: Zap,
                title: "Build Fast",
                desc: "48-hour intensive creation",
              },
              {
                icon: Trophy,
                title: "Win Big",
                desc: "Showcase real innovation",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="stoic-card p-6 text-center"
              >
                <item.icon className="w-10 h-10 text-accent mx-auto mb-4" />
                <h3 className="font-pixel text-sm text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="font-serif text-sm text-muted-foreground">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-pixel text-lg text-primary-foreground mb-4">
              READY TO BEGIN THE JOURNEY?
            </h2>
            <p className="font-serif text-primary-foreground/80 mb-8 max-w-xl mx-auto">
              Join us for an experience that combines learning, creation, and competition.
            </p>
            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-gold flex items-center gap-2 mx-auto"
              >
                Enter the Arena
                <ArrowRight size={14} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
};

export default EventFlow;
