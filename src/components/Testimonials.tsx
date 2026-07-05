import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, Star, ArrowLeft, ArrowRight, Sparkles, TrendingUp, ThumbsUp, ShieldCheck } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  metric: string;
  metricLabel: string;
  rating: number;
  category: "Media Production" | "CGI & Animation" | "Digital Strategy";
  avatarText: string;
  avatarColor: string;
}

interface TestimonialsProps {
  customShowcaseImage?: string | null;
}

export default function Testimonials({ customShowcaseImage }: TestimonialsProps = {}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [filterCategory, setFilterCategory] = useState<string>("All");

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Rohan Krishnakumar",
      role: "Managing Director",
      company: "The Spice Valley Resorts",
      content:
        "Swanaya Media completely revolutionized our resort's digital presence. Aadithyan's team shot cinematic drone captures and designed a luxury brand experience that drove direct booking inquiries up by 140% in just one season. Truly top-tier work.",
      metric: "+140% Bookings",
      metricLabel: "Direct Reservation Inquiries",
      rating: 5,
      category: "Media Production",
      avatarText: "RK",
      avatarColor: "from-blue-600 to-cyan-500",
    },
    {
      id: 2,
      name: "Sneha Kurian",
      role: "Director of Marketing",
      company: "VibeWear Lifestyle Brands",
      content:
        "The CGI visualizations and 3D product animations developed by Chikku Media exceeded our expectations. They brought our tech-fashion lineup to life with stunning post-VFX and clean motion graphics. Our ad campaigns performed exceptionally well.",
      metric: "2.4M+ Views",
      metricLabel: "Social Media Engagement",
      rating: 5,
      category: "CGI & Animation",
      avatarText: "SK",
      avatarColor: "from-indigo-600 to-purple-500",
    },
    {
      id: 3,
      name: "Dr. Anand Chandrasekhar",
      role: "Operations Head",
      company: "Aura Dental & Wellness Clinics",
      content:
        "As a brand consultant, Aadithyan helped us construct an automated marketing system. He integrated automated content pipelines using custom AI configurations, saving us dozens of weekly hours while maintaining high-fidelity clinical branding.",
      metric: "-20h/week",
      metricLabel: "Operational Overhead Cut",
      rating: 5,
      category: "Digital Strategy",
      avatarText: "AC",
      avatarColor: "from-emerald-600 to-teal-500",
    },
    {
      id: 4,
      name: "Varun K. Menon",
      role: "Co-Founder",
      company: "NextGen EduTech startup",
      content:
        "The strategic copywriting and performance marketing campaigns designed for our product launch were flawless. Aadithyan managed our Meta Ads and PPC campaigns with clinical precision, helping us acquire our first 1,000 paid subscribers.",
      metric: "4.8x ROAS",
      metricLabel: "Return on Ad Spend",
      rating: 5,
      category: "Digital Strategy",
      avatarText: "VM",
      avatarColor: "from-purple-600 to-pink-500",
    },
  ];

  const categories = ["All", "Media Production", "CGI & Animation", "Digital Strategy"];

  const filteredTestimonials = filterCategory === "All"
    ? testimonials
    : testimonials.filter((t) => t.category === filterCategory);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % filteredTestimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + filteredTestimonials.length) % filteredTestimonials.length);
  };

  const handleCategoryChange = (cat: string) => {
    setFilterCategory(cat);
    setActiveIndex(0);
  };

  // Safe reference for currently active filtered item
  const activeTestimonial = filteredTestimonials[activeIndex] || filteredTestimonials[0] || testimonials[0];

  // Auto-sliding interval to cycle every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 6000);

    return () => clearInterval(interval);
  }, [activeIndex, filterCategory, filteredTestimonials.length]);

  return (
    <section
      id="testimonials"
      className="py-24 px-6 relative bg-gradient-to-b from-[#030712] to-[#050914] overflow-hidden"
    >
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 right-10 w-80 h-80 bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="font-mono text-xs text-blue-400 font-semibold tracking-widest uppercase mb-2">
            03 / Client Endorsements
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Social Proof & Client Stories
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mt-4 mx-auto" />
          <p className="text-gray-400 text-sm sm:text-base font-light max-w-2xl mx-auto mt-4">
            Hear from industry leaders, startup founders, and brand partners who collaborated with Aadithyan's agencies to deliver visual excellence and automation.
          </p>
        </div>

        {/* Quick Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`testimonial-filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer border transition-all duration-300 ${
                filterCategory === cat
                  ? "bg-blue-600/10 border-blue-500 text-blue-400 font-bold"
                  : "bg-gray-950 border-gray-800/80 text-gray-400 hover:text-white hover:border-gray-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Main Selected Testimonial Interactive Slide Card (7 columns) */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div className="relative min-h-[350px] lg:min-h-[380px] bg-gradient-to-b from-[#090e1c] to-[#04060c] border border-gray-800/80 rounded-2xl p-6 md:p-8 shadow-2xl overflow-hidden flex flex-col justify-between">
              
              {/* Premium Gradient bar top */}
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />

              {/* Backside giant watermark icon */}
              <Quote className="absolute right-6 top-8 w-32 h-32 text-gray-950/40 pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6 flex-1 flex flex-col justify-between relative z-10"
                >
                  <div className="space-y-4">
                    {/* Stars and Category badge */}
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1 text-amber-400">
                        {[...Array(activeTestimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono font-semibold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full uppercase border border-blue-500/15">
                        {activeTestimonial.category}
                      </span>
                    </div>

                    {/* Content statement */}
                    <p className="text-gray-200 text-base md:text-lg font-light leading-relaxed italic">
                      "{activeTestimonial.content}"
                    </p>
                  </div>

                  {/* Profile Signature bottom */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-gray-900 mt-6">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${activeTestimonial.avatarColor} flex items-center justify-center font-display font-extrabold text-white text-base shadow-lg`}
                      >
                        {activeTestimonial.avatarText}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-white">{activeTestimonial.name}</h4>
                        <p className="text-xs text-gray-400">
                          {activeTestimonial.role} •{" "}
                          <span className="text-gray-500">{activeTestimonial.company}</span>
                        </p>
                      </div>
                    </div>

                    {/* Mobile/Compact controls in signature */}
                    <div className="flex items-center gap-2 self-end sm:self-center">
                      <button
                        id="testimonial-prev-btn"
                        onClick={prevTestimonial}
                        className="w-9 h-9 rounded-lg bg-gray-950 hover:bg-gray-900 border border-gray-800 hover:border-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer active:scale-95"
                        aria-label="Previous Testimonial"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <span className="text-xs font-mono text-gray-500">
                        {activeIndex + 1} / {filteredTestimonials.length}
                      </span>
                      <button
                        id="testimonial-next-btn"
                        onClick={nextTestimonial}
                        className="w-9 h-9 rounded-lg bg-gray-950 hover:bg-gray-900 border border-gray-800 hover:border-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors cursor-pointer active:scale-95"
                        aria-label="Next Testimonial"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Dots */}
              <div className="flex justify-center gap-2 pt-4 border-t border-gray-900/60 mt-4 relative z-10">
                {filteredTestimonials.map((_, idx) => (
                  <button
                    key={idx}
                    id={`testimonial-dot-${idx}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activeIndex === idx
                        ? "w-8 bg-blue-500"
                        : "w-2 bg-gray-700 hover:bg-gray-600"
                    }`}
                    aria-label={`Go to testimonial ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Social Proof Stats, Metrics & Portrait (4 columns) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Row 1: Key Deliverable Impact */}
            <div className="flex-1 bg-gradient-to-b from-[#090d19] to-[#04060c] border border-gray-800/80 rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-500 to-indigo-500" />
              
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-gray-800 pb-4">
                  <span className="font-mono text-xs text-indigo-400 font-bold uppercase tracking-wider">
                    Key Deliverable Impact
                  </span>
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                </div>

                {/* Big Metric Visualizer */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTestimonial.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="space-y-3"
                  >
                    <div className="p-4 bg-gray-950/80 rounded-xl border border-gray-900/60 flex flex-col justify-center">
                      <p className="font-display font-extrabold text-3xl md:text-4xl text-white tracking-tight bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400 bg-clip-text text-transparent">
                        {activeTestimonial.metric}
                      </p>
                      <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider mt-1.5 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                        {activeTestimonial.metricLabel}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Static Global Social Proof Markers */}
                <div className="pt-6 border-t border-gray-900/80 space-y-3.5">
                  <h4 className="font-mono text-[10px] uppercase tracking-wider text-gray-500 font-semibold">
                    Portfolio Standards
                  </h4>
                  
                  <div className="flex items-center gap-2.5 text-xs text-gray-300">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>98% Project Completion Rate</span>
                  </div>

                  <div className="flex items-center gap-2.5 text-xs text-gray-300">
                    <ThumbsUp className="w-4 h-4 text-blue-400 shrink-0" />
                    <span>100% Satisfied Brand Partners</span>
                  </div>
                </div>
              </div>

              {/* Consultation Call Action Link */}
              <div className="pt-6 mt-6 border-t border-gray-900/80">
                <a
                  href="#estimator"
                  className="w-full py-3.5 rounded-xl bg-gray-950 hover:bg-gray-900 border border-gray-800 text-xs text-gray-300 font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  Configure Custom Blueprint
                  <ArrowRight className="w-3.5 h-3.5 text-gray-500" />
                </a>
              </div>
            </div>

            {/* Row 2: Portrait / PBG Image with animating effect */}
            <div className="h-[200px] bg-[#04060c] border border-gray-800/80 rounded-2xl relative overflow-hidden shadow-2xl group flex flex-col justify-end p-6">
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 z-10" />
              
              {/* Animating PBG Image inside Viewport */}
              <div className="absolute inset-0 overflow-hidden">
                <motion.img
                  animate={{
                    scale: [1, 1.06, 1],
                    x: [0, -6, 0],
                    y: [0, 4, 0],
                  }}
                  transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  src={customShowcaseImage || "/src/assets/images/swanaya_brand_bg_1783248817156.jpg"}
                  alt="Aadithyan M. Menon - Brand Quality Verification"
                  className="w-full h-full object-cover object-center mix-blend-luminosity opacity-40 group-hover:mix-blend-normal group-hover:opacity-85 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Big Text Overlay at the top of the image */}
              <div className="absolute top-4 left-4 z-20 pointer-events-none">
                <span className="text-xl sm:text-2xl font-display font-black tracking-tighter text-white/90 uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                  SWANAYA
                </span>
              </div>

              {/* Cinematic Vignette, Color and Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-950/20 via-transparent to-indigo-950/20 z-10 pointer-events-none" />

              {/* Tech Laser / Scanline pulse */}
              <motion.div
                initial={{ y: "-100%" }}
                animate={{ y: "100%" }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent z-10 pointer-events-none"
              />

              {/* Portrait Signature details */}
              <div className="relative z-20 flex flex-col gap-1">
                <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-ping" />
                  Studio Verification
                </p>
                <h4 className="text-sm font-display font-extrabold text-white">
                  Aadithyan M. Menon
                </h4>
                <p className="text-xs text-gray-400 font-light font-mono">
                  Founder & Creative Director
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
