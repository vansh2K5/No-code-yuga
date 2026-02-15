import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import logoMain from "@/assets/logo.png";
import logoTextWhite from "@/assets/logo text.png";

const navLinks = [
  { path: "/", label: "Home", pageNum: 1 },
  { path: "/about", label: "About", pageNum: 2 },
  { path: "/event-flow", label: "Event Flow", pageNum: 3 },
  { path: "/sponsor", label: "Sponsors", pageNum: 4 },
  { path: "/register", label: "Register", pageNum: 5 },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 rounded-lg mx-2 mt-2 pixel-border shadow-pixel ${
        isScrolled ? "glass py-3 bg-background/90" : "bg-background/80 py-5"
      }`}
    >
      <div className="container mx-auto px-2 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <motion.img
            whileHover={{ scale: 1.02 }}
            src={logoMain}
            alt="No-Code Yuga logo"
            className="h-10 sm:h-11 w-auto object-contain"
          />
          <motion.img
            whileHover={{ scale: 1.02 }}
            src={logoTextWhite}
            alt="No-Code Yuga"
            className="h-12 sm:h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative px-4 py-2 font-serif text-sm transition-colors duration-200 ${
                location.pathname === link.path
                  ? "text-accent"
                  : "text-foreground hover:text-accent"
              }`}
            >
              <span className="animated-underline">{link.label}</span>
              {location.pathname === link.path && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute bottom-0 left-2 right-2 h-0.5 bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </div>

        {/* CTA Button - Desktop */}
        <Link to="/register">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="hidden lg:block btn-gold text-[10px]"
          >
            Enter the Arena
          </motion.button>
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-foreground hover:text-accent transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass border-t border-border"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className={`block px-4 py-3 font-serif text-base rounded transition-colors ${
                      location.pathname === link.path
                        ? "bg-accent/10 text-accent"
                        : "text-foreground hover:bg-muted hover:text-accent"
                    }`}
                  >
                    <span className="font-pixel text-[8px] text-muted-foreground mr-3">
                      0{link.pageNum}
                    </span>
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <Link to="/register">
                <motion.a
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="btn-gold text-[10px] text-center mt-2"
                >
                  Enter the Arena
                </motion.a>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
