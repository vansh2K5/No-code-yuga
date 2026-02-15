import { motion } from "framer-motion";
import { PageTransition, childVariants } from "@/components/PageTransition";
import { RegistrationForm } from "@/components/RegistrationForm";
import { Calendar, MapPin, Clock, Users } from "lucide-react";

const eventDetails = [
  {
    icon: Calendar,
    label: "Date",
    value: "March 2025",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Virtual & In-Person",
  },
  {
    icon: Clock,
    label: "Duration",
    value: "48 Hours",
  },
  {
    icon: Users,
    label: "Team Size",
    value: "1-4 Members",
  },
];

const Register = () => {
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
              PAGE 03 • REGISTER
            </span>
            <h1 className="font-pixel text-2xl md:text-3xl text-foreground mb-6">
              ENTER THE<br />ARENA
            </h1>
            <p className="font-serif text-lg text-muted-foreground leading-relaxed">
              This is your call to action. Step forward as a creator, not a coder. 
              Prove your vision in the ultimate test of innovation and determination.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Event Details */}
      <section className="py-8 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {eventDetails.map((detail, index) => (
              <motion.div
                key={detail.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center py-4"
              >
                <detail.icon className="w-6 h-6 text-accent mx-auto mb-2" />
                <p className="font-pixel text-[8px] text-muted-foreground mb-1">
                  {detail.label}
                </p>
                <p className="font-serif text-sm font-semibold text-foreground">
                  {detail.value}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <RegistrationForm />
              </motion.div>
            </div>

            {/* Sidebar Info */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="stoic-card p-6 mb-6"
              >
                <h3 className="font-pixel text-xs text-foreground mb-4">
                  YOUR CHALLENGE AWAITS
                </h3>
                <ul className="space-y-3">
                  {[
                    "48-hour no-code innovation sprint",
                    "AI-powered creation tools at your disposal",
                    "Mentorship from industry warriors",
                    "Battle-tested networking opportunities",
                    "Glory, prizes, and eternal recognition",
                  ].map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 font-serif text-sm text-muted-foreground"
                    >
                      <span className="font-pixel text-[8px] text-accent mt-1">
                        ⚔️
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="stoic-card p-6"
              >
                <h3 className="font-pixel text-xs text-foreground mb-4">
                  ARE YOU READY?
                </h3>
                <ul className="space-y-3">
                  {[
                    "Students from any academy welcome",
                    "No coding experience required—only courage",
                    "All skill levels accepted for the trial",
                    "Solo warriors or team alliances",
                  ].map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 font-serif text-sm text-muted-foreground"
                    >
                      <span className="font-pixel text-[8px] text-accent mt-1">
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="py-8 bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <p className="font-serif text-sm text-muted-foreground">
            <span className="font-pixel text-[8px] text-accent">NOTE:</span>{" "}
            Registration data will be securely processed. We'll contact you 
            with further details after submission.
          </p>
        </div>
      </section>
    </PageTransition>
  );
};

export default Register;
