import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Play, ArrowRight, Video, Brain, LineChart, MapPin, Laptop, Smartphone, ExternalLink, ShieldCheck } from "lucide-react";

interface HeroProps {
  onScrollTo: (sectionId: string) => void;
  customShowcaseImage?: string;
}

export default function Hero({ onScrollTo, customShowcaseImage }: HeroProps) {
  const [activeTab, setActiveTab] = useState<"device" | "ventures">("device");

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden bg-gradient-to-b from-[#03020c] via-[#050716] to-[#030712]"
    >
      {/* Dynamic Background Glowing Effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/3 right-1/4 translate-x-1/2 translate-y-1/2 w-[450px] h-[450px] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Decorative Grid Backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1118270c_1px,transparent_1px),linear-gradient(to_bottom,#1118270c_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content (8 columns in layout grid or centered-styled text block) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Location Badge */}
          <motion.div
            id="hero-badge"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-6"
          >
            <MapPin className="w-3.5 h-3.5 text-blue-400 animate-bounce" />
            Ernakulam, Kerala, India
          </motion.div>

          {/* Display Name */}
          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.1] mb-6"
          >
            Empowering Brands through <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
              AI & Cinematic Storytelling
            </span>
          </motion.h1>

          {/* Job Titles Tag Cloud */}
          <motion.div
            id="hero-skills-cloud"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap gap-2 md:gap-3 mb-8"
          >
            <span className="px-4 py-1.5 rounded-lg bg-gray-900/80 border border-gray-800 text-gray-200 text-sm font-medium flex items-center gap-2">
              <Video className="w-4 h-4 text-blue-400" />
              Media Entrepreneur
            </span>
            <span className="px-4 py-1.5 rounded-lg bg-gray-900/80 border border-gray-800 text-gray-200 text-sm font-medium flex items-center gap-2">
              <Brain className="w-4 h-4 text-indigo-400" />
              AI Researcher
            </span>
            <span className="px-4 py-1.5 rounded-lg bg-gray-900/80 border border-gray-800 text-gray-200 text-sm font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              Creative Director
            </span>
            <span className="px-4 py-1.5 rounded-lg bg-gray-900/80 border border-gray-800 text-gray-200 text-sm font-medium flex items-center gap-2">
              <LineChart className="w-4 h-4 text-emerald-400" />
              Digital Marketer
            </span>
          </motion.div>

          {/* Direct Intro pitch */}
          <motion.p
            id="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gray-300 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl mb-10"
          >
            I am <strong className="font-semibold text-white">Aadithyan M. Menon</strong>. 
            I synthesize premium cinematic visuals with advanced AI automation, prompt engineering, and performance marketing to translate innovative ideas into high-impact digital realities.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            id="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <button
              id="hero-cta-playground"
              onClick={() => onScrollTo("playground")}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 active:scale-95 transition-all duration-300 cursor-pointer border border-blue-400/20"
            >
              <Brain className="w-5 h-5 text-blue-200" />
              Launch AI Playground
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
            <button
              id="hero-cta-services"
              onClick={() => onScrollTo("services")}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gray-900 hover:bg-gray-800 text-gray-200 hover:text-white font-semibold border border-gray-800 hover:border-gray-700 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <Play className="w-4 h-4 text-indigo-400 fill-indigo-400/20" />
              Explore Services
            </button>
          </motion.div>
        </div>

        {/* Right Content (Artistic Interactive Panel - 5 columns) */}
        <motion.div
          id="hero-visual-panel"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col justify-center items-center lg:items-end w-full"
        >
          {/* Main Visual Card Container */}
          <div className="relative w-full max-w-sm rounded-2xl border border-gray-800/80 bg-gradient-to-b from-[#0b0f19]/90 to-[#04060b]/90 p-5 shadow-2xl backdrop-blur-sm group overflow-hidden">
            {/* Ambient gold/blue light bar */}
            <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-400" />

            {/* Top Navigation Switcher tabs to toggles */}
            <div className="flex items-center justify-between border-b border-gray-900 pb-3 mb-4">
              <div className="flex gap-1.5 p-1 bg-gray-950/80 rounded-lg border border-gray-850">
                <button
                  onClick={() => setActiveTab("device")}
                  className={`px-3 py-1.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-1 ${
                    activeTab === "device"
                      ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      : "text-gray-400 hover:text-white border border-transparent"
                  }`}
                >
                  <Laptop className="w-3.5 h-3.5" />
                  Showcase Device
                </button>
                <button
                  onClick={() => setActiveTab("ventures")}
                  className={`px-3 py-1.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center gap-1 ${
                    activeTab === "ventures"
                      ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      : "text-gray-400 hover:text-white border border-transparent"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Ventures
                </button>
              </div>

              <span className="font-mono text-[9px] text-gray-500 font-semibold tracking-widest uppercase">
                Studio Hub
              </span>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "device" ? (
                /* 1. BRAND PORTRAIT DEVICE MOCKUP */
                <motion.div
                  key="device-pane"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  {/* High Fidelity Web Browser Frame Mockup */}
                  <div className="relative rounded-xl border border-gray-800 bg-gray-950 overflow-hidden shadow-2xl group/device">
                    {/* Browser Address Bar */}
                    <div className="bg-gray-900 px-3 py-2 flex items-center justify-between gap-3 border-b border-gray-950">
                      {/* Window Dot controls */}
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                      </div>
                      
                      {/* URL Textbox */}
                      <div className="flex-1 max-w-[190px] bg-gray-950 px-2 py-0.5 rounded-md border border-gray-850 flex items-center justify-center gap-1">
                        <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span className="text-[9px] font-mono text-gray-400 truncate tracking-wide">
                          swanaya.in/consultant
                        </span>
                      </div>
                      
                      <ExternalLink className="w-3 h-3 text-gray-500" />
                    </div>

                    {/* Viewport content housing the brand photo */}
                    <div className="relative h-[240px] overflow-hidden bg-gray-950">
                      <img
                        src={customShowcaseImage || "/src/assets/images/swanaya_brand_bg_1783248817156.jpg"}
                        alt="Aadithyan M Menon - Consultant Portrait"
                        className="w-full h-full object-cover object-top transition-all duration-700 group-hover/device:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* Interactive Glassmorphism overlay banner on hover */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-gray-950 via-gray-950/80 to-transparent p-3 pt-6 pointer-events-none">
                        <span className="block text-[10px] font-mono font-bold text-blue-400 tracking-widest uppercase">
                          Consultant Portrait
                        </span>
                        <h5 className="text-sm font-display font-extrabold text-white mt-0.5">
                          Aadithyan M Menon
                        </h5>
                        <p className="text-[10px] text-gray-400">
                          Digital Marketing Consultant • Swanaya Enterprises
                        </p>
                      </div>

                      {/* Bezel Glossy Highlight */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.02] via-transparent to-transparent pointer-events-none" />
                    </div>
                  </div>

                  {/* Device Base trackpad representation to complete Device look */}
                  <div className="h-2 w-1/2 mx-auto bg-gray-800 rounded-b-xl relative shadow-lg">
                    <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-gray-700 rounded-b" />
                  </div>

                  {/* Descriptive pitch under Device */}
                  <div className="text-center pt-2">
                    <p className="text-xs text-gray-400 font-light italic">
                      &ldquo;Synthesizing digital marketing, premium film, and custom AI tools.&rdquo;
                    </p>
                  </div>
                </motion.div>
              ) : (
                /* 2. ACTIVE VENTURES SECTION */
                <motion.div
                  key="ventures-pane"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <div className="space-y-3.5">
                    {/* Swanaya Media */}
                    <div className="flex items-start gap-3.5 p-3 rounded-xl bg-gray-950/60 border border-gray-850 hover:bg-gray-800/40 transition-colors duration-200">
                      <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold shrink-0 font-display text-sm">
                        S
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-white">Swanaya Media Enterprises</h4>
                        <p className="text-[11px] text-gray-400 mt-0.5">Media, Creative Branding & Corporate Ad Campaigns</p>
                        <span className="inline-block mt-1 text-[8px] font-mono text-blue-400 font-bold uppercase tracking-widest bg-blue-400/10 px-1.5 py-0.5 rounded">
                          Founder & Creative Dir.
                        </span>
                      </div>
                    </div>

                    {/* Chikku Media */}
                    <div className="flex items-start gap-3.5 p-3 rounded-xl bg-gray-950/60 border border-gray-850 hover:bg-gray-800/40 transition-colors duration-200">
                      <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold shrink-0 font-display text-sm">
                        C
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-white">Chikku Media Lab</h4>
                        <p className="text-[11px] text-gray-400 mt-0.5">Post-Production, 3D CGI, VFX & Motion Graphics</p>
                        <span className="inline-block mt-1 text-[8px] font-mono text-indigo-400 font-bold uppercase tracking-widest bg-indigo-400/10 px-1.5 py-0.5 rounded">
                          Co-Founder
                        </span>
                      </div>
                    </div>

                    {/* Anhad Vibes */}
                    <div className="flex items-start gap-3.5 p-3 rounded-xl bg-gray-950/60 border border-gray-850 hover:bg-gray-800/40 transition-colors duration-200">
                      <div className="w-9 h-9 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-bold shrink-0 font-display text-sm">
                        A
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-white">Anhad Vibes Studios</h4>
                        <p className="text-[11px] text-gray-400 mt-0.5">Operations Consulting & Strategic Performance Systems</p>
                        <span className="inline-block mt-1 text-[8px] font-mono text-purple-400 font-bold uppercase tracking-widest bg-purple-400/10 px-1.5 py-0.5 rounded">
                          Operations Lead
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Active telemetry indicator */}
                  <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-gray-900">
                    <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                      Verified Active
                    </span>
                    <span>Kerala Regional Hub</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick interactive quote box */}
            <div className="mt-4 pt-3.5 border-t border-gray-900 flex items-center justify-between text-xs text-gray-400">
              <span className="italic text-[11px]">Kerala&apos;s digital future.</span>
              <button
                onClick={() => onScrollTo("estimator")}
                className="text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-0.5 cursor-pointer text-[11px]"
              >
                Plan Project →
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
