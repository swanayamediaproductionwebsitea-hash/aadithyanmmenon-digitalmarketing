import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight, Sparkles, Sun, Moon } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export default function Navbar({ activeSection, onNavigate, theme, onToggleTheme }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Calculate dynamic scroll progress percentage
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    };
    window.addEventListener("scroll", handleScroll);
    // Initial calculation
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "hero", label: "Landing Page" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "testimonials", label: "Testimonials" },
    { id: "projects", label: "Projects" },
    { id: "services", label: "Services" },
    { id: "playground", label: "AI Playground" },
    { id: "estimator", label: "Consultation Planner" },
    { id: "contact", label: "Contact" },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#030712]/80 backdrop-blur-md border-b border-gray-800/60 py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      {/* Fixed Dynamic Scroll Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gray-200/5 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 transition-all duration-100 ease-out rounded-r-full"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          id="nav-logo"
          onClick={() => handleItemClick("hero")}
          className="flex items-center gap-2 group cursor-pointer text-left"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-500 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-300">
            A
          </div>
          <div className="leading-tight">
            <span className="font-display font-bold text-lg tracking-tight text-white block">
              Aadithyan M. Menon
            </span>
            <span className="text-[10px] font-mono text-blue-400 uppercase tracking-widest block">
              Media • AI • Marketing
            </span>
          </div>
        </button>

        {/* Desktop Nav Items */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => handleItemClick(item.id)}
                className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer ${
                  isActive ? "text-blue-400" : "text-gray-300 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-blue-500 to-indigo-400 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            id="nav-theme-toggle"
            onClick={onToggleTheme}
            className="p-2.5 bg-gray-950/40 hover:bg-gray-900/60 border border-gray-800 hover:border-gray-700 text-gray-400 hover:text-white rounded-xl transition-all cursor-pointer shadow-md active:scale-95"
            aria-label="Toggle Theme"
          >
            {theme === "light" ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>

          <button
            id="nav-cta"
            onClick={() => handleItemClick("estimator")}
            className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-95 transition-all duration-200 cursor-pointer border border-blue-400/20"
          >
            <Sparkles className="w-4 h-4 text-blue-200 animate-pulse" />
            Book Custom Consult
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            id="mobile-theme-toggle"
            onClick={onToggleTheme}
            className="p-2 bg-gray-950/40 border border-gray-800 text-gray-400 rounded-lg transition-colors cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === "light" ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-400" />}
          </button>

          <button
            id="mobile-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-gray-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden w-full bg-[#030712]/95 backdrop-blur-lg border-b border-gray-800/80 absolute top-full left-0 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`mobile-nav-link-${item.id}`}
                  onClick={() => handleItemClick(item.id)}
                  className={`text-left py-2.5 text-base font-medium border-b border-gray-800/40 ${
                    activeSection === item.id ? "text-blue-400 font-semibold" : "text-gray-300"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                id="mobile-nav-cta"
                onClick={() => handleItemClick("estimator")}
                className="w-full mt-2 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg text-sm font-semibold flex items-center justify-center gap-2 shadow-lg"
              >
                Book Consult
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
