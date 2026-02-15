import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import logoMain from "@/assets/logo.png";
import logoTextBlack from "@/assets/logo text_p.png";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 relative overflow-hidden">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-10" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4"
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={logoMain}
                  alt="No-Code Yuga logo"
                  className="h-10 sm:h-11 w-auto object-contain"
                />
                <img
                  src={logoTextBlack}
                  alt="No-Code Yuga"
                  className="h-12 sm:h-14 w-auto object-contain"
                />
              </div>
            </motion.div>
            <p className="font-serif text-sm text-primary-foreground/70 leading-relaxed">
              Building the future of innovation, one no-code app at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-pixel text-xs mb-4 text-accent">Navigation</h4>
            <ul className="space-y-2">
              {[
                { path: "/", label: "Home" },
                { path: "/about", label: "About" },
                { path: "/register", label: "Register" },
                { path: "/sponsor", label: "Sponsor" },
                { path: "/past-event", label: "Past Event" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-serif text-sm text-primary-foreground/70 hover:text-accent transition-colors animated-underline inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-pixel text-xs mb-4 text-accent">Connect</h4>
            <div className="space-y-3">
              <a
                href="https://discord.gg"
                target="_blank"
                rel="noopener noreferrer"
                className="font-serif text-sm text-primary-foreground/70 hover:text-accent transition-colors block"
              >
                Discord Community
              </a>
              <a
                href="mailto:hello@nocodeyuga.com"
                className="font-serif text-sm text-primary-foreground/70 hover:text-accent transition-colors block"
              >
                hello@nocodeyuga.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-primary-foreground/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-serif text-xs text-primary-foreground/50">
            © 2025 No-Code Yuga. All rights reserved.
          </p>
          <p className="font-pixel text-[8px] text-accent/70">
            BUILT WITH WISDOM • POWERED BY INNOVATION
          </p>
        </div>
      </div>
    </footer>
  );
}
