import { motion } from "framer-motion";
import { PageTransition, childVariants } from "@/components/PageTransition";
import { Link } from "react-router-dom";
import {
  Eye,
  Users,
  Megaphone,
  Award,
  Briefcase,
  Heart,
  ArrowRight,
} from "lucide-react";

const benefits = [
  {
    icon: Eye,
    title: "Brand Visibility",
    description:
      "Reach thousands of innovative students and tech enthusiasts who represent the next generation of talent and consumers.",
  },
  {
    icon: Users,
    title: "Direct Student Reach",
    description:
      "Connect directly with motivated, creative students who are building real projects—your future employees and collaborators.",
  },
  {
    icon: Heart,
    title: "Community Goodwill",
    description:
      "Support education and innovation, empowering students to build without barriers and discover their potential.",
  },
];

const tiers = [
  {
    name: "Bronze",
    tagline: "Foundation Supporter",
    features: [
      "Logo on event materials",
      "Social media recognition",
      "Certificate of sponsorship",
    ],
  },
  {
    name: "Silver",
    tagline: "Innovation Partner",
    features: [
      "Everything in Bronze",
      "Speaking opportunity",
      "Booth at networking session",
      "Resume access of participants",
    ],
  },
  {
    name: "Gold",
    tagline: "Premier Champion",
    features: [
      "Everything in Silver",
      "Keynote presentation slot",
      "Exclusive mentorship session",
      "Logo on winner certificates",
      "First access to top talent",
    ],
  },
];

const Sponsor = () => {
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
              PAGE 04 • SPONSORS
            </span>
            <h1 className="font-pixel text-2xl md:text-3xl text-foreground mb-6">
              WHY SPONSOR<br />NO-CODE YUGA?
            </h1>
            <p className="font-serif text-lg text-muted-foreground leading-relaxed">
              Join a movement that values innovation, education, and community. 
              Connect with exceptional talent while making a meaningful impact on the future of technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who Attends */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="page-label">
              WHO ATTENDS
            </span>
            <h2 className="font-pixel text-lg md:text-xl text-foreground mb-4">
              EXCEPTIONAL TALENT
            </h2>
            <p className="font-serif text-muted-foreground max-w-2xl mx-auto">
              No-Code Yuga attracts students, builders, and creators who are passionate about innovation and eager to learn.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                title: "Students",
                desc: "Ambitious learners from universities and colleges seeking to build real-world skills.",
              },
              {
                title: "Builders",
                desc: "Aspiring developers and entrepreneurs exploring no-code as a pathway to creation.",
              },
              {
                title: "Creators",
                desc: "Designers, thinkers, and innovators who want to bring their ideas to life without technical barriers.",
              },
            ].map((attendee, index) => (
              <motion.div
                key={attendee.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border-2 border-primary shadow-pixel p-6 text-center"
              >
                <h3 className="font-pixel text-sm text-foreground mb-3">
                  {attendee.title}
                </h3>
                <p className="font-serif text-sm text-muted-foreground">
                  {attendee.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="page-label">
              WHAT SPONSORS GET
            </span>
            <h2 className="font-pixel text-lg md:text-xl text-foreground mb-4">
              SPONSOR BENEFITS
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
                className="bg-card border-2 border-primary shadow-pixel p-6"
              >
                <div className="w-12 h-12 pixel-border bg-accent/10 flex items-center justify-center mb-4">
                  <benefit.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-pixel text-[10px] text-foreground mb-3">
                  {benefit.title}
                </h3>
                <p className="font-serif text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsorship Tiers */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="font-pixel text-[10px] text-accent mb-2 block">
              TIERS
            </span>
            <h2 className="font-pixel text-lg md:text-xl text-foreground mb-4">
              SPONSORSHIP LEVELS
            </h2>
            <p className="font-serif text-muted-foreground max-w-xl mx-auto">
              Choose the level that aligns with your goals and budget
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {tiers.map((tier, index) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ scale: 1.02 }}
                className="bg-card border-2 border-primary shadow-pixel p-6"
              >
                <div className="text-center mb-6">
                  <span className="font-pixel text-[10px] text-muted-foreground">
                    {tier.tagline}
                  </span>
                  <h3 className="font-pixel text-lg text-foreground mt-2">
                    {tier.name}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {tier.features.map((feature, fIndex) => (
                    <li
                      key={fIndex}
                      className="flex items-start gap-3 font-serif text-sm text-muted-foreground"
                    >
                      <span className="font-pixel text-[8px] text-accent mt-1">
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-pixel text-lg md:text-xl text-primary-foreground mb-6">
              READY TO PARTNER?
            </h2>
            <p className="font-serif text-primary-foreground/80 max-w-xl mx-auto mb-8">
              Let's discuss how we can create a meaningful partnership that 
              benefits your brand and empowers student innovators.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:sponsors@nocodeyuga.com">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-gold flex items-center gap-2"
                >
                  Partner With Us
                  <ArrowRight size={14} />
                </motion.button>
              </a>
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-pixel bg-transparent border-primary-foreground text-primary-foreground"
                >
                  Learn About Us
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Sponsor;
