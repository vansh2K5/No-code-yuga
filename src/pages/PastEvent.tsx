import { motion } from "framer-motion";
import { PageTransition, childVariants } from "@/components/PageTransition";
import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowRight, Calendar, Trophy, Users, Award, Star } from "lucide-react";
import galleryImg from "@/assets/MyShell_generated_Pixel Art Generator_260208_182028.png";
import hoverImg from "@/assets/1749713675840.jpg";

const eventHighlights = [
  {
    icon: Users,
    value: "50+",
    label: "Participants",
  },
  {
    icon: Trophy,
    value: "12",
    label: "Projects Built",
  },
  {
    icon: Star,
    value: "8",
    label: "Mentors",
  },
];

const timeline = [
  {
    time: "Day 1 - Morning",
    title: "Opening Ceremony",
    description: "Welcome address, rules explanation, and team formation.",
  },
  {
    time: "Day 1 - Afternoon",
    title: "Ideation & Planning",
    description: "Teams brainstorm, select their app concepts, and begin prototyping.",
  },
  {
    time: "Day 1 - Evening",
    title: "Mentor Sessions",
    description: "One-on-one mentorship rounds with industry professionals.",
  },
  {
    time: "Day 2 - Full Day",
    title: "Build Sprint",
    description: "Intensive development phase with no-code tools and AI assistance.",
  },
  {
    time: "Day 2 - Evening",
    title: "Presentations & Judging",
    description: "Teams present their apps to judges and audience.",
  },
  {
    time: "Finale",
    title: "Awards Ceremony",
    description: "Winners announced, prizes distributed, and networking celebration.",
  },
];

const PastEvent = () => {
  const [isHovered, setIsHovered] = useState(false);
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
              PAGE 05 • PAST EVENT
            </span>
            <h1 className="font-pixel text-2xl md:text-3xl text-foreground mb-6">
              PROOF OF<br />CREDIBILITY
            </h1>
            <p className="font-serif text-lg text-muted-foreground leading-relaxed">
              See the results of our inaugural event and the real impact we've made 
              on student innovation. Numbers, stories, and outcomes that speak for themselves.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Event Card */}
      <section className="py-8 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="stoic-card p-8 md:p-12"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 pixel-border-gold bg-accent/10 flex items-center justify-center">
                  <Calendar className="w-10 h-10 text-accent" />
                </div>
              </div>
              <div className="flex-1">
                <span className="font-pixel text-[10px] text-muted-foreground">
                  NOVEMBER 2024
                </span>
                <h2 className="font-pixel text-lg md:text-xl text-foreground mt-2 mb-3">
                  NO-CODE YUGA 1.0
                </h2>
                <p className="font-serif text-muted-foreground leading-relaxed">
                  {/* Replace with event visuals */}
                  Our inaugural 48-hour hackathon brought together students from 
                  diverse backgrounds to explore the possibilities of no-code 
                  development. Armed with AI tools and creative vision, participants 
                  built functional applications that impressed judges and sponsors alike.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto">
            {eventHighlights.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-accent mx-auto mb-3" />
                <p className="font-pixel text-xl md:text-2xl text-foreground mb-1">
                  {stat.value}
                </p>
                <p className="font-serif text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="font-pixel text-[10px] text-accent mb-2 block">
              THE JOURNEY
            </span>
            <h2 className="font-pixel text-lg md:text-xl text-foreground mb-4">
              EVENT TIMELINE
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

              {timeline.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className={`relative flex flex-col md:flex-row gap-4 mb-12 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Custom animation hook here */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.2 }}
                  >
                    {/* Content */}
                    <div className={`flex-1 ml-12 md:ml-0 ${index % 2 === 0 ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                      <span className="font-pixel text-[8px] text-accent">
                        {item.time}
                      </span>
                      <h3 className="font-pixel text-sm text-foreground mt-1 mb-2">
                        {item.title}
                      </h3>
                      <p className="font-serif text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>

                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 top-0 w-3 h-3 bg-accent border-2 border-background -translate-x-1/2" />

                  {/* Spacer for desktop */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <blockquote className="wisdom-card px-8 py-10 md:px-16 md:py-12">
              {/* Replace with more testimonials */}
              <p className="font-serif text-lg md:text-xl text-muted-foreground/90 italic leading-relaxed">
                "I never thought I could build an app. No-Code Yuga showed me that
                with the right tools and mindset, anyone can bring their ideas to life.
                The experience was transformative."
              </p>
              <footer className="mt-6 font-pixel text-[10px] tracking-[0.3em] text-accent uppercase">
                THE WINNER
              </footer>
            </blockquote>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="page-label">
              GALLERY
            </span>
            <h2 className="font-pixel text-lg md:text-xl text-foreground mb-4">
              EVENT HIGHLIGHTS
            </h2>
            <p className="font-serif text-muted-foreground">
              Glimpses from No-Code Yuga 1.0 - where pixels met passion.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              onHoverStart={() => setIsHovered(true)}
              onHoverEnd={() => setIsHovered(false)}
              className="pixel-border overflow-hidden"
            >
              <img src={isHovered ? hoverImg : galleryImg} alt="Event Highlight 1" className="w-full h-64 object-contain" />
              {/* Replace with more event visuals */}
            </motion.div>
            {/* Placeholder for additional images */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="pixel-border-gold overflow-hidden bg-card flex items-center justify-center h-64"
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 pixel-border bg-accent/10 flex items-center justify-center">
                  <Star className="w-8 h-8 text-accent" />
                </div>
                <p className="font-pixel text-xs text-accent">
                  MORE COMING SOON
                </p>
              </div>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="pixel-border-gold overflow-hidden bg-card flex items-center justify-center h-64"
            >
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 pixel-border bg-accent/10 flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-accent" />
                </div>
                <p className="font-pixel text-xs text-accent">
                  WINNER MOMENTS
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-pixel text-lg text-foreground mb-4">
              READY FOR THE NEXT ONE?
            </h2>
            <p className="font-serif text-muted-foreground mb-8 max-w-xl mx-auto">
              Don't miss your chance to be part of No-Code Yuga 2.0. 
              Register now and join the next chapter of innovation.
            </p>
            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-gold flex items-center gap-2 mx-auto"
              >
                Register Now
                <ArrowRight size={14} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
};

export default PastEvent;
