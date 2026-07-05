import * as React from "react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
import FeaturedProjects from "./components/FeaturedProjects";
import Expertise from "./components/Expertise";
import Playground from "./components/Playground";
import ProjectEstimator from "./components/ProjectEstimator";
import Contact from "./components/Contact";
import SocialSidebar from "./components/SocialSidebar";
import PartnerAdmin from "./components/PartnerAdmin";
import { Sparkles, ArrowUp, Github, Linkedin, ArrowRight, Home, CloudUpload, BookOpen, Clock, Sliders, ChevronDown, ChevronUp, CheckSquare, Square, Eye, Info } from "lucide-react";

export default function App() {
  const [viewMode, setViewMode] = useState<"landing" | "hub">("landing");
  const [activeSection, setActiveSection] = useState("hero");
  const [prefilledServices, setPrefilledServices] = useState<string[]>([]);
  const [prefilledTimeline, setPrefilledTimeline] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isProjectsUnlocked, setIsProjectsUnlocked] = useState(true);

  // Dynamic Theme state
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    return (localStorage.getItem("app_theme") as "dark" | "light") || "dark";
  });

  // Global Drag & Drop state counter to prevent flickering on child hover
  const [dragCounter, setDragCounter] = useState(0);

  // Apply theme class to document element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("light");
    } else {
      root.classList.remove("light");
    }
    localStorage.setItem("app_theme", theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  };

  // Custom showcase image uploaded via Google Drive or local Drag & Drop
  const [customShowcaseImage, setCustomShowcaseImage] = useState<string | null>(() => {
    return localStorage.getItem("custom_showcase_image");
  });

  const handleImageUploaded = (base64Data: string) => {
    setCustomShowcaseImage(base64Data);
    localStorage.setItem("custom_showcase_image", base64Data);
  };

  const handleResetImage = () => {
    setCustomShowcaseImage(null);
    localStorage.removeItem("custom_showcase_image");
  };

  // Dynamic Reading Time calculation states
  const [liveReadingTimes, setLiveReadingTimes] = useState<Record<string, { words: number; minutes: number }>>({
    about: { words: 580, minutes: 3 },
    experience: { words: 820, minutes: 4 },
    testimonials: { words: 410, minutes: 2 },
    projects: { words: 790, minutes: 4 },
    services: { words: 430, minutes: 2 },
    playground: { words: 310, minutes: 2 },
    estimator: { words: 290, minutes: 2 },
    contact: { words: 210, minutes: 1 },
  });

  const [isPlannerOpen, setIsPlannerOpen] = useState(true);
  const [selectedSections, setSelectedSections] = useState<string[]>([
    "about", "experience", "testimonials", "projects", "services", "playground", "estimator", "contact"
  ]);

  useEffect(() => {
    if (viewMode === "hub") {
      const timer = setTimeout(() => {
        const sections = [
          { id: "about", key: "about", fallbackWords: 580 },
          { id: "experience", key: "experience", fallbackWords: 820 },
          { id: "testimonials", key: "testimonials", fallbackWords: 410 },
          { id: "projects", key: "projects", fallbackWords: 790 },
          { id: "services", key: "services", fallbackWords: 430 },
          { id: "playground", key: "playground", fallbackWords: 310 },
          { id: "estimator", key: "estimator", fallbackWords: 290 },
          { id: "contact", key: "contact", fallbackWords: 210 },
        ];

        const updated: Record<string, { words: number; minutes: number }> = {};
        sections.forEach((sec) => {
          const el = document.getElementById(sec.id);
          if (el) {
            const text = el.innerText || "";
            const cleanText = text.replace(/\s+/g, " ").trim();
            const words = cleanText ? cleanText.split(" ").length : sec.fallbackWords;
            const minutes = Math.max(1, Math.ceil(words / 200));
            updated[sec.key] = { words, minutes };
          } else {
            const minutes = Math.max(1, Math.ceil(sec.fallbackWords / 200));
            updated[sec.key] = { words: sec.fallbackWords, minutes };
          }
        });

        setLiveReadingTimes(updated);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [viewMode, customShowcaseImage]);

  // Global Drag & Drop handlers
  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragCounter(prev => prev + 1);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragCounter(prev => Math.max(0, prev - 1));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragCounter(0);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === "string") {
            handleImageUploaded(reader.result);
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };

  // Active section tracker on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (viewMode === "landing") {
        const scrollPosition = window.scrollY + 200;
        const sections = ["hero", "projects"];
        
        for (const section of sections) {
          const el = document.getElementById(section);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveSection(section);
              break;
            }
          }
        }
        setShowScrollTop(window.scrollY > 300);
        return;
      }

      const scrollPosition = window.scrollY + 200;
      const sections = ["about", "experience", "testimonials", "projects", "services", "playground", "estimator", "contact"];
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }

      // Show/hide scroll to top button
      setShowScrollTop(window.scrollY > 600);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [viewMode]);

  const handleNavigate = (sectionId: string) => {
    if (sectionId === "hero") {
      setViewMode("landing");
      setActiveSection("hero");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (sectionId === "projects" && viewMode === "landing") {
      const el = document.getElementById("projects");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        setActiveSection("projects");
        return;
      }
    }

    setViewMode("hub");
    setActiveSection(sectionId);

    // Give a brief delay for the Hub view elements to mount in the DOM before scrolling
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 150);
  };

  const handleQuoteSubmit = (services: string[], timeline: string) => {
    setPrefilledServices(services);
    setPrefilledTimeline(timeline);
    
    // Smooth scroll down to contact section
    setTimeout(() => {
      handleNavigate("contact");
    }, 100);
  };

  const handleClearPrefill = () => {
    setPrefilledServices([]);
    setPrefilledTimeline("");
  };

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="relative min-h-screen bg-[#030712] selection:bg-blue-500/30 selection:text-white"
    >
      {/* Global Drag & Drop Overlay */}
      <AnimatePresence>
        {dragCounter > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gray-950/80 backdrop-blur-xl border-4 border-dashed border-blue-500/50 m-6 rounded-3xl pointer-events-none"
          >
            <div className="p-6 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-4 animate-bounce">
              <CloudUpload className="w-12 h-12" />
            </div>
            <h3 className="text-2xl font-display font-extrabold text-white tracking-tight uppercase text-center px-4">
              Drop Anywhere to Update Showcase Portrait!
            </h3>
            <p className="text-sm text-gray-400 mt-2 max-w-md text-center px-6 leading-relaxed">
              Release your local image file anywhere on this window to instantly update Aadithyan&apos;s digital showcase device portrait on the homepage.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Premium Translucent Header */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} theme={theme} onToggleTheme={handleToggleTheme} />

      {/* Main Sections with Animating Transitions */}
      <main className="pt-24 min-h-[calc(100vh-80px)] overflow-hidden">
        <AnimatePresence mode="wait">
          {viewMode === "landing" ? (
            <motion.div
              key="landing-page-view"
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -15 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="space-y-16 animate-fade-in"
            >
              <Hero onScrollTo={handleNavigate} customShowcaseImage={customShowcaseImage || undefined} />
              <FeaturedProjects isUnlockedShared={isProjectsUnlocked} setIsUnlockedShared={setIsProjectsUnlocked} customShowcaseImage={customShowcaseImage} />
            </motion.div>
          ) : (
            <motion.div
              key="workspace-hub-view"
              initial={{ opacity: 0, scale: 1.01, y: -15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.01, y: 15 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="space-y-16"
            >
              {/* Profile Header Operations Banner for the Hub Page */}
              <div className="max-w-7xl mx-auto px-6 pt-6">
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.5 }}
                  className="bg-gradient-to-r from-blue-950/30 via-[#070b18] to-[#04060c] border border-gray-800/80 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 z-10" />
                  <div className="space-y-2">
                    <span className="font-mono text-[10px] text-blue-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                      HQ Operations Hub & Deep Profile
                    </span>
                    <h2 className="text-xl sm:text-2xl font-display font-extrabold text-white">
                      Aadithyan M. Menon&apos;s Professional Workspace
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-400 max-w-2xl font-light leading-relaxed">
                      You are now inside the master production hub. Browse professional experience timelines, explore interactive AI prompting widgets, configure project cost blueprints, and initiate custom media consultation agreements.
                    </p>
                  </div>
                  <button
                    onClick={() => handleNavigate("hero")}
                    className="shrink-0 px-5 py-3 rounded-xl bg-gray-950 hover:bg-gray-900 border border-gray-800 text-xs text-gray-200 hover:text-white font-semibold flex items-center gap-2 transition-all cursor-pointer group shadow-xl active:scale-95"
                  >
                    <Home className="w-3.5 h-3.5 text-blue-400 group-hover:-translate-x-0.5 transition-transform" />
                    Return to Landing Page
                  </button>
                </motion.div>
              </div>

              {/* Dynamic Reading Engagement & Content Planner */}
              <div className="max-w-7xl mx-auto px-6">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="bg-gradient-to-b from-[#0b0f19] to-[#04060c] border border-gray-800/85 rounded-2xl shadow-2xl overflow-hidden relative"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500" />
                  
                  {/* Card Header & Toggler */}
                  <div 
                    onClick={() => setIsPlannerOpen(!isPlannerOpen)}
                    className="p-5 md:p-6 flex items-center justify-between border-b border-gray-900/60 cursor-pointer select-none group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-sm sm:text-base text-white flex items-center gap-2">
                          Interactive Hub Reading Planner
                          <span className="font-mono text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                            Live Metrics
                          </span>
                        </h3>
                        <p className="text-xs text-gray-400 mt-0.5 font-light">
                          Select the components you plan to review to dynamically calibrate estimated engagement times.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-indigo-400 hidden sm:inline-flex items-center gap-1 bg-indigo-500/5 px-2.5 py-1 rounded-lg border border-indigo-500/10">
                        <Sliders className="w-3.5 h-3.5 animate-pulse" />
                        Configure Session
                      </span>
                      <button className="p-1.5 rounded-lg border border-gray-800 text-gray-400 group-hover:text-white group-hover:border-gray-700 transition-colors">
                        {isPlannerOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <AnimatePresence initial={false}>
                    {isPlannerOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="p-6 space-y-6">
                          {/* Live Statistics Banner Grid */}
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                            {/* Summary Meter (5 columns) */}
                            <div className="md:col-span-5 bg-gray-950/40 border border-gray-800/60 rounded-xl p-5 flex flex-col justify-between relative overflow-hidden group">
                              <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/10 transition-colors duration-500" />
                              <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500">
                                Estimated Session Calibration
                              </span>
                              <div className="mt-4 space-y-1">
                                <div className="text-3xl font-display font-extrabold text-white flex items-baseline gap-1.5">
                                  ~{
                                    selectedSections.reduce((acc, id) => acc + (liveReadingTimes[id]?.minutes || 0), 0)
                                  }
                                  <span className="text-sm font-light text-gray-400 font-sans">mins duration</span>
                                </div>
                                <div className="text-xs text-gray-500 font-mono">
                                  Cumulative Word Count: {
                                    selectedSections.reduce((acc, id) => acc + (liveReadingTimes[id]?.words || 0), 0).toLocaleString()
                                  } words
                                </div>
                              </div>
                              <div className="mt-5 space-y-2">
                                <div className="h-1.5 w-full bg-gray-900 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 transition-all duration-500"
                                    style={{ 
                                      width: `${Math.min(100, (selectedSections.length / 8) * 100)}%` 
                                    }}
                                  />
                                </div>
                                <div className="flex justify-between text-[10px] font-mono text-gray-500">
                                  <span>Coverage: {selectedSections.length} of 8 components</span>
                                  <span>{Math.round((selectedSections.length / 8) * 100)}% of content</span>
                                </div>
                              </div>
                            </div>

                            {/* Controls and quick toggles (7 columns) */}
                            <div className="md:col-span-7 bg-gray-950/40 border border-gray-800/60 rounded-xl p-5 flex flex-col justify-between">
                              <div className="space-y-2">
                                <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500 flex items-center gap-1.5">
                                  <Info className="w-3.5 h-3.5 text-blue-400" />
                                  Engagement Insights
                                </span>
                                <p className="text-xs text-gray-400 font-light leading-relaxed">
                                  Select or deselect content modules below to simulate custom reading paths. The system uses a certified model calibrated at an average silent comprehension speed of 200 words per minute.
                                </p>
                              </div>
                              <div className="flex flex-wrap items-center gap-3 mt-4 pt-3 border-t border-gray-900/60">
                                <button
                                  onClick={() => setSelectedSections(["about", "experience", "testimonials", "projects", "services", "playground", "estimator", "contact"])}
                                  className="px-3 py-1.5 rounded-lg border border-gray-800 hover:border-indigo-500/30 text-[11px] font-semibold text-gray-300 hover:text-indigo-400 bg-gray-950 hover:bg-indigo-950/20 transition-all cursor-pointer"
                                >
                                  Select All Sections
                                </button>
                                <button
                                  onClick={() => setSelectedSections([])}
                                  className="px-3 py-1.5 rounded-lg border border-gray-800 hover:border-gray-700 text-[11px] font-semibold text-gray-400 hover:text-white bg-gray-950 transition-all cursor-pointer"
                                >
                                  Clear Selection
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Section Selectors Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                            {[
                              { id: "about", label: "01 / Detailed Profile", name: "About Aadithyan", minutes: liveReadingTimes.about.minutes, words: liveReadingTimes.about.words },
                              { id: "experience", label: "02 / Ventures & Timelines", name: "Ventures & Milestones", minutes: liveReadingTimes.experience.minutes, words: liveReadingTimes.experience.words },
                              { id: "testimonials", label: "03 / Client Endorsements", name: "Testimonials & Proof", minutes: liveReadingTimes.testimonials.minutes, words: liveReadingTimes.testimonials.words },
                              { id: "projects", label: "04 / Confidential Case Studies", name: "Portfolio Case Studies", minutes: liveReadingTimes.projects.minutes, words: liveReadingTimes.projects.words },
                              { id: "services", label: "05 / Deliverables & Services", name: "Expertise & Offerings", minutes: liveReadingTimes.services.minutes, words: liveReadingTimes.services.words },
                              { id: "playground", label: "06 / AI Experience Lab", name: "Interactive AI Sandbox", minutes: liveReadingTimes.playground.minutes, words: liveReadingTimes.playground.words },
                              { id: "estimator", label: "07 / Consultation Planner", name: "Complexity Estimator", minutes: liveReadingTimes.estimator.minutes, words: liveReadingTimes.estimator.words },
                              { id: "contact", label: "08 / Interactive Contact Form", name: "Contact & Collaboration", minutes: liveReadingTimes.contact.minutes, words: liveReadingTimes.contact.words },
                            ].map((sec) => {
                              const isChecked = selectedSections.includes(sec.id);
                              return (
                                <div
                                  key={sec.id}
                                  className={`p-4 rounded-xl border transition-all duration-300 flex flex-col justify-between h-36 relative overflow-hidden group/item ${
                                    isChecked
                                      ? "bg-[#060a15]/50 border-indigo-500/20 shadow-lg shadow-indigo-500/2"
                                      : "bg-gray-950/20 border-gray-900/60 opacity-60 hover:opacity-85"
                                  }`}
                                >
                                  {/* Absolute Glow */}
                                  {isChecked && (
                                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-indigo-500/10 to-transparent rounded-bl-full pointer-events-none" />
                                  )}

                                  <div>
                                    <div className="flex items-center justify-between">
                                      <span className="font-mono text-[9px] text-gray-500 uppercase">
                                        {sec.label}
                                      </span>
                                      <button
                                        onClick={() => {
                                          if (isChecked) {
                                            setSelectedSections(prev => prev.filter(x => x !== sec.id));
                                          } else {
                                            setSelectedSections(prev => [...prev, sec.id]);
                                          }
                                        }}
                                        className="p-1 text-gray-400 hover:text-white transition-colors cursor-pointer"
                                        aria-label="Toggle Selection"
                                      >
                                        {isChecked ? (
                                          <CheckSquare className="w-4 h-4 text-indigo-400" />
                                        ) : (
                                          <Square className="w-4 h-4 text-gray-700" />
                                        )}
                                      </button>
                                    </div>
                                    <h4 className="font-display font-bold text-xs sm:text-sm text-white mt-1.5 group-hover/item:text-indigo-400 transition-colors">
                                      {sec.name}
                                    </h4>
                                  </div>

                                  <div className="flex items-center justify-between pt-3 mt-3 border-t border-gray-900/40">
                                    <div className="font-mono text-[10px] text-gray-400 flex items-center gap-1.5">
                                      <Clock className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                                      <span>~{sec.minutes} min ({sec.words})</span>
                                    </div>
                                    <button
                                      onClick={() => handleNavigate(sec.id === "projects" ? "projects" : sec.id === "services" ? "services" : sec.id)}
                                      className="p-1 rounded bg-gray-950 hover:bg-gray-900 border border-gray-900 hover:border-gray-800 text-[10px] text-blue-400 flex items-center gap-1 font-semibold hover:text-blue-300 transition-all cursor-pointer"
                                      title="Jump to Section"
                                    >
                                      <Eye className="w-3 h-3" />
                                      <span>Jump</span>
                                    </button>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Section 1: Detailed Profile */}
              <div className="max-w-7xl mx-auto px-6 flex justify-end -mb-12 relative z-20">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#090e1c]/90 border border-gray-800 text-[11px] font-mono text-gray-400 shadow-xl backdrop-blur-sm">
                  <Clock className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
                  Estimated: ~{liveReadingTimes.about.minutes} min read ({liveReadingTimes.about.words} words)
                </span>
              </div>
              <About />

              {/* Premium Gradient Separator */}
              <div className="max-w-5xl mx-auto px-6 py-4">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-500/10 via-indigo-500/20 via-purple-500/10 to-transparent" />
              </div>

              {/* Section 2: Ventures & Milestones */}
              <div className="max-w-7xl mx-auto px-6 flex justify-end -mb-12 relative z-20">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#090e1c]/90 border border-gray-800 text-[11px] font-mono text-gray-400 shadow-xl backdrop-blur-sm">
                  <Clock className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                  Estimated: ~{liveReadingTimes.experience.minutes} min read ({liveReadingTimes.experience.words} words)
                </span>
              </div>
              <Experience />

              {/* Premium Gradient Separator */}
              <div className="max-w-5xl mx-auto px-6 py-4">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-500/10 via-indigo-500/20 via-purple-500/10 to-transparent" />
              </div>

              {/* Section 2.5: Testimonials & Client Proof */}
              <div className="max-w-7xl mx-auto px-6 flex justify-end -mb-12 relative z-20">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#090e1c]/90 border border-gray-800 text-[11px] font-mono text-gray-400 shadow-xl backdrop-blur-sm">
                  <Clock className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  Estimated: ~{liveReadingTimes.testimonials.minutes} min read ({liveReadingTimes.testimonials.words} words)
                </span>
              </div>
              <Testimonials customShowcaseImage={customShowcaseImage} />

              {/* Premium Gradient Separator */}
              <div className="max-w-5xl mx-auto px-6 py-4">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-500/10 via-indigo-500/20 via-purple-500/10 to-transparent" />
              </div>

              {/* Section 2.8: Confidential Case Studies Portfolio */}
              <div className="max-w-7xl mx-auto px-6 flex justify-end -mb-12 relative z-20">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#090e1c]/90 border border-gray-800 text-[11px] font-mono text-gray-400 shadow-xl backdrop-blur-sm">
                  <Clock className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                  Estimated: ~{liveReadingTimes.projects.minutes} min read ({liveReadingTimes.projects.words} words)
                </span>
              </div>
              <FeaturedProjects isUnlockedShared={isProjectsUnlocked} setIsUnlockedShared={setIsProjectsUnlocked} customShowcaseImage={customShowcaseImage} />

              {/* Premium Gradient Separator */}
              <div className="max-w-5xl mx-auto px-6 py-4">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-500/10 via-indigo-500/20 via-purple-500/10 to-transparent" />
              </div>

              {/* Section 3: Agency Deliverables & Services */}
              <div className="max-w-7xl mx-auto px-6 flex justify-end -mb-12 relative z-20">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#090e1c]/90 border border-gray-800 text-[11px] font-mono text-gray-400 shadow-xl backdrop-blur-sm">
                  <Clock className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  Estimated: ~{liveReadingTimes.services.minutes} min read ({liveReadingTimes.services.words} words)
                </span>
              </div>
              <Expertise />

              {/* Premium Gradient Separator */}
              <div className="max-w-5xl mx-auto px-6 py-4">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-500/10 via-indigo-500/20 via-purple-500/10 to-transparent" />
              </div>

              {/* Section 4: AI Sandbox / Playground */}
              <div className="max-w-7xl mx-auto px-6 flex justify-end -mb-12 relative z-20">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#090e1c]/90 border border-gray-800 text-[11px] font-mono text-gray-400 shadow-xl backdrop-blur-sm">
                  <Clock className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                  Estimated: ~{liveReadingTimes.playground.minutes} min read ({liveReadingTimes.playground.words} words)
                </span>
              </div>
              <Playground />

              {/* Premium Gradient Separator */}
              <div className="max-w-5xl mx-auto px-6 py-4">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-500/10 via-indigo-500/20 via-purple-500/10 to-transparent" />
              </div>

              {/* Section 5: Consultation Planner & Cost Estimator */}
              <div className="max-w-7xl mx-auto px-6 flex justify-end -mb-12 relative z-20">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#090e1c]/90 border border-gray-800 text-[11px] font-mono text-gray-400 shadow-xl backdrop-blur-sm">
                  <Clock className="w-3.5 h-3.5 text-teal-400 animate-pulse" />
                  Estimated: ~{liveReadingTimes.estimator.minutes} min read ({liveReadingTimes.estimator.words} words)
                </span>
              </div>
              <ProjectEstimator onQuoteSubmit={handleQuoteSubmit} />

              {/* Premium Gradient Separator */}
              <div className="max-w-5xl mx-auto px-6 py-4">
                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-500/10 via-indigo-500/20 via-purple-500/10 to-transparent" />
              </div>

              {/* Section 6: Interactive Contact form */}
              <div className="max-w-7xl mx-auto px-6 flex justify-end -mb-12 relative z-20">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#090e1c]/90 border border-gray-800 text-[11px] font-mono text-gray-400 shadow-xl backdrop-blur-sm">
                  <Clock className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                  Estimated: ~{liveReadingTimes.contact.minutes} min read ({liveReadingTimes.contact.words} words)
                </span>
              </div>
              <Contact
                prefilledServices={prefilledServices}
                prefilledTimeline={prefilledTimeline}
                onClearPrefill={handleClearPrefill}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer block */}
      <footer id="app-footer" className="bg-[#02040a] border-t border-gray-900/80 py-12 px-6 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-display font-extrabold text-sm text-white tracking-wider uppercase flex items-center gap-1.5 justify-center md:justify-start">
              <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
              Aadithyan M. Menon
            </h3>
            <p className="text-xs text-gray-500 mt-1.5 font-light">
              © 2026. All Rights Reserved. Swanaya Media Production. Ernakulam, Kerala.
            </p>
          </div>

          {/* Social credentials */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="w-9 h-9 rounded-lg bg-gray-950 hover:bg-gray-900 border border-gray-850 hover:border-blue-500/30 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="w-9 h-9 rounded-lg bg-gray-950 hover:bg-gray-900 border border-gray-850 hover:border-indigo-500/30 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>

      {/* Persistent Social Floating Sidebar */}
      <SocialSidebar />

      {/* Partner Admin Console with Google Drive integration */}
      <PartnerAdmin
        onImageUploaded={handleImageUploaded}
        currentImage={customShowcaseImage}
        onResetImage={handleResetImage}
      />

      {/* Scroll to Top button */}
      {showScrollTop && (
        <button
          id="scroll-to-top"
          onClick={() => handleNavigate("hero")}
          className="fixed bottom-6 right-6 z-40 p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-lg shadow-blue-500/20 active:scale-95 transition-all duration-300 cursor-pointer border border-blue-400/20"
          aria-label="Scroll to Top"
        >
          <ArrowUp className="fixed-scroll-icon w-4 h-4" />
        </button>
      )}
    </div>
  );
}
