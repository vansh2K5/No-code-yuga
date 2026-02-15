import { motion } from "framer-motion";
import { PageTransition, childVariants } from "@/components/PageTransition";
import { TeamCarousel } from "@/components/TeamCarousel";
import { Target, Lightbulb, Handshake, Rocket } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Mission",
    description:
      "To democratize app development by empowering students to build without traditional coding barriers.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Embracing AI-powered tools that transform ideas into functional applications in record time.",
  },
  {
    icon: Handshake,
    title: "Community",
    description:
      "Building bridges between aspiring creators, industry mentors, and forward-thinking companies.",
  },
  {
    icon: Rocket,
    title: "Impact",
    description:
      "Creating pathways for students to showcase their potential and launch their careers.",
  },
];

const About = () => {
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
              PAGE 02 • ABOUT
            </span>
            <h1 className="font-pixel text-2xl md:text-3xl text-foreground mb-6">
              THE THOUGHT BEHIND<br />THE MOVEMENT
            </h1>
            <p className="font-serif text-lg text-muted-foreground leading-relaxed">
              In an era of rapid technological change, we pause to reflect on the deeper 
              implications of no-code innovation and its role in shaping the future of creation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="stoic-card p-8 md:p-12">
                <span className="page-label">
                  ORIGIN
                </span>
                <h2 className="font-pixel text-lg md:text-xl text-foreground mb-6">
                  THE BIRTH OF NO-CODE YUGA
                </h2>
                <p className="font-serif text-muted-foreground leading-relaxed mb-4">
                  No-Code Yuga emerged from a simple observation: the tools for creation 
                  have evolved far beyond the traditional barriers of syntax and compilation.
                </p>
                <p className="font-serif text-muted-foreground leading-relaxed">
                  In a world where artificial intelligence can generate code, debug logic, 
                  and even design interfaces, we asked ourselves: why should the power of 
                  creation remain the exclusive domain of those who memorize programming languages?
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  whileHover={{ y: -2 }}
                  className="p-6 bg-card border-2 border-primary shadow-pixel"
                >
                  <value.icon className="w-8 h-8 text-accent mb-4" />
                  <h3 className="font-pixel text-[10px] text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="font-serif text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="font-pixel text-[10px] text-accent mb-2 block">
              THE COUNCIL
            </span>
            <h2 className="font-pixel text-xl md:text-2xl text-foreground mb-4">
              MEET THE TEAM
            </h2>
            <p className="font-serif text-muted-foreground max-w-xl mx-auto">
              Guided by wisdom, driven by innovation—meet the minds behind No-Code Yuga
            </p>
          </motion.div>

          <TeamCarousel />
        </div>
      </section>

      {/* Why Students Matter */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="page-label">
              WHY STUDENTS
            </span>
            <h2 className="font-pixel text-xl md:text-2xl text-foreground mb-6">
              THE FUTURE BELONGS TO THE CURIOUS
            </h2>
            <p className="font-serif text-muted-foreground leading-relaxed mb-8">
              Students represent the purest form of innovation—unburdened by legacy systems, 
              untainted by industry politics, driven by genuine curiosity and the desire to solve real problems.
            </p>
            <p className="font-serif text-muted-foreground leading-relaxed">
              Yet, traditional education often limits their potential by teaching outdated skills 
              and syntax memorization. No-Code Yuga provides a platform where students can 
              demonstrate their true capabilities, unhindered by artificial barriers.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="font-pixel text-[10px] text-accent mb-4 block">
                OUR PHILOSOPHY
              </span>
              <h2 className="font-pixel text-lg md:text-xl text-foreground mb-8">
                "THE OBSTACLE IS THE WAY"
              </h2>
              <p className="font-serif text-muted-foreground leading-relaxed mb-6">
                Like the Stoics who saw challenges as opportunities for growth, 
                we see the barriers of traditional coding as an invitation to 
                innovate. When we remove the obstacle of syntax, what remains 
                is pure creativity and problem-solving.
              </p>
              <p className="font-serif text-muted-foreground leading-relaxed">
                No-Code Yuga isn't about taking shortcuts—it's about choosing 
                the right tools for the modern age. Just as the philosophers 
                of Athens didn't need to carve their own styluses to write 
                wisdom, today's innovators don't need to write assembly code 
                to build transformative applications.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default About;
