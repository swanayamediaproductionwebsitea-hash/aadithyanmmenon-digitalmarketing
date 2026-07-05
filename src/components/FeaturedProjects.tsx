import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Lock, Unlock, Key, Eye, EyeOff, ShieldAlert, Sparkles, 
  ArrowLeft, ArrowRight, ExternalLink, Image, Film, 
  Layers, ChevronLeft, ChevronRight, CheckCircle, Tag,
  Plus, Play, Pause, RefreshCw, Upload, Check, Info
} from "lucide-react";

interface Project {
  id: number;
  title: string;
  category: "Visual Media" | "CGI & Animation" | "Corporate Branding";
  agency: string;
  description: string;
  tags: string[];
  metrics: string;
  images: string[];
}

interface FeaturedProjectsProps {
  isUnlockedShared?: boolean;
  setIsUnlockedShared?: (unlocked: boolean) => void;
  customShowcaseImage?: string | null;
}

export default function FeaturedProjects({ isUnlockedShared, setIsUnlockedShared, customShowcaseImage }: FeaturedProjectsProps = {}) {
  // Login State - Default to UNLOCKED (true) to hide the admin credential panel on load
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [localIsUnlocked, setLocalIsUnlocked] = useState(true);
  
  const isUnlocked = isUnlockedShared !== undefined ? isUnlockedShared : localIsUnlocked;
  const setIsUnlocked = setIsUnlockedShared !== undefined ? setIsUnlockedShared : setLocalIsUnlocked;

  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Carousel & Filtering States
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [filterCategory, setFilterCategory] = useState<string>("All");

  // Autoplay / Autopacer "Enable Animated Sites" State
  const [isAutoplay, setIsAutoplay] = useState(true);
  const [progress, setProgress] = useState(0);

  // Dynamic projects list allowing additions of custom/uploaded images
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      title: "Swanaya Cinematic Brand Narrative",
      category: "Visual Media",
      agency: "Swanaya Media Enterprises",
      description: "A comprehensive digital video campaign and aerial drone documentary shot across high-end luxury resorts in Kerala. Focuses on organic narrative pacing and high-contrast color grading with premium cinematic transitions.",
      tags: ["4K Production", "Color Grading", "DaVinci Resolve", "Commercial Film"],
      metrics: "94% Audience Retention",
      images: [
        "/src/assets/images/video_production_bg_1783248849428.jpg",
        "/src/assets/images/swanaya_brand_bg_1783248817156.jpg",
        "/src/assets/images/ai_research_bg_1783248831634.jpg"
      ]
    },
    {
      id: 2,
      title: "Chikku Media 3D CGI Product Rollout",
      category: "CGI & Animation",
      agency: "Chikku Media Lab",
      description: "An immersive 3D animation simulation depicting advanced consumer tech gear in physics-authoritative environments. Features bespoke light-tracing composites and realistic material texturing for retail social ads.",
      tags: ["Blender 3D", "Octane Render", "Post-VFX Compositing", "Foley Sound Design"],
      metrics: "2.4M+ Impressions",
      images: [
        "/src/assets/images/ai_research_bg_1783248831634.jpg",
        "/src/assets/images/video_production_bg_1783248849428.jpg",
        "/src/assets/images/swanaya_brand_bg_1783248817156.jpg"
      ]
    },
    {
      id: 3,
      title: "Eco-Reserve Hospitality Rebranding",
      category: "Corporate Branding",
      agency: "Swanaya Media Enterprises",
      description: "A complete brand identity overhaul including brand guidelines, custom type scales, bespoke illustration styles, and a high-performance consulting package that aligned operational messaging with sustainable design principles.",
      tags: ["Brand Identity", "Visual Guidelines", "Typography", "Performance Consulting"],
      metrics: "+140% Booking Inquiries",
      images: [
        "/src/assets/images/swanaya_brand_bg_1783248817156.jpg",
        "/src/assets/images/ai_research_bg_1783248831634.jpg",
        "/src/assets/images/video_production_bg_1783248849428.jpg"
      ]
    }
  ]);

  // Sync customShowcaseImage prop to project image list
  useEffect(() => {
    if (customShowcaseImage) {
      setProjects(prevProjects => {
        return prevProjects.map(proj => {
          if (!proj.images.includes(customShowcaseImage)) {
            return {
              ...proj,
              images: [customShowcaseImage, ...proj.images]
            };
          }
          return proj;
        });
      });
      setActiveImageIdx(0); // Select the uploaded image as current active slide
    }
  }, [customShowcaseImage]);

  // Dynamic Image Studio form states
  const [customUrl, setCustomUrl] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auto-clear toast helper
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Autoplay / Autopacer ticker
  useEffect(() => {
    if (!isUnlocked || !isAutoplay) {
      setProgress(0);
      return;
    }

    const intervalTime = 40; // update progress smooth every 40ms
    const totalDuration = 4000; // 4 seconds per slide
    const increment = (intervalTime / totalDuration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          // Trigger next slide
          handleNextImage();
          return 0;
        }
        return prev + increment;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isUnlocked, isAutoplay, activeProjectIdx, activeImageIdx]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    setTimeout(() => {
      if (username.trim().toLowerCase() === "aadithyan" && password.trim() === "aadithyan") {
        setIsUnlocked(true);
        setIsSubmitting(false);
      } else {
        setErrorMessage("Invalid cryptographic key or credentials. Please verify and retry.");
        setIsSubmitting(false);
      }
    }, 1000);
  };

  const categories = ["All", "Visual Media", "CGI & Animation", "Corporate Branding"];

  const filteredProjects = filterCategory === "All"
    ? projects
    : projects.filter((p) => p.category === filterCategory);

  const activeProject = filteredProjects[activeProjectIdx] || filteredProjects[0] || projects[0];

  // Rotate through image carousel within the selected active project
  const handleNextImage = () => {
    if (!activeProject) return;
    setActiveImageIdx((prev) => (prev + 1) % activeProject.images.length);
    setProgress(0);
  };

  const handlePrevImage = () => {
    if (!activeProject) return;
    setActiveImageIdx((prev) => (prev - 1 + activeProject.images.length) % activeProject.images.length);
    setProgress(0);
  };

  // Switch between projects in list
  const handleSelectProject = (idx: number) => {
    setActiveProjectIdx(idx);
    setActiveImageIdx(0);
    setProgress(0);
  };

  // Add Custom / Preset Image to Carousel State
  const handleAddImage = (url: string) => {
    if (!url.trim()) return;
    
    setProjects(prevProjects => {
      return prevProjects.map(proj => {
        if (proj.id === activeProject.id) {
          // Check if already exists in list to avoid duplicates
          if (proj.images.includes(url)) {
            setToastMessage("This image is already present in this project's carousel!");
            return proj;
          }
          const updatedImages = [...proj.images, url];
          setActiveImageIdx(updatedImages.length - 1); // Select the newly added image
          setToastMessage(`Successfully added image to ${proj.title}!`);
          return {
            ...proj,
            images: updatedImages
          };
        }
        return proj;
      });
    });
    setCustomUrl("");
    setProgress(0);
  };

  // Reset Carousel to original list
  const handleResetCarousel = () => {
    const originalMap: Record<number, string[]> = {
      1: [
        "/src/assets/images/video_production_bg_1783248849428.jpg",
        "/src/assets/images/swanaya_brand_bg_1783248817156.jpg",
        "/src/assets/images/ai_research_bg_1783248831634.jpg"
      ],
      2: [
        "/src/assets/images/ai_research_bg_1783248831634.jpg",
        "/src/assets/images/video_production_bg_1783248849428.jpg",
        "/src/assets/images/swanaya_brand_bg_1783248817156.jpg"
      ],
      3: [
        "/src/assets/images/swanaya_brand_bg_1783248817156.jpg",
        "/src/assets/images/ai_research_bg_1783248831634.jpg",
        "/src/assets/images/video_production_bg_1783248849428.jpg"
      ]
    };

    setProjects(prev => prev.map(p => ({
      ...p,
      images: originalMap[p.id] || p.images
    })));
    setActiveImageIdx(0);
    setProgress(0);
    setToastMessage("Reset active carousels to default pristine configuration!");
  };

  return (
    <section id="projects" className="py-24 px-6 relative bg-[#03050c] overflow-hidden border-t border-gray-900/40">
      {/* Absolute Ambient Radiance */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-16">
          <p className="font-mono text-xs text-blue-400 font-semibold tracking-widest uppercase mb-2">
            04 / Case Studies
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Confidential Executive Portfolio
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mt-4 mx-auto md:mx-0" />
          <p className="text-gray-400 text-sm sm:text-base font-light max-w-2xl mt-4 leading-relaxed">
            Explore interactive asset carousels, verified deliverables, and customizable project imagery. Use the Studio Controls below the images to dynamically inject new creative samples!
          </p>
        </div>

        {/* Dynamic Interactive Toasts */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-6 left-6 z-50 px-5 py-4 bg-gray-950 border border-emerald-500/30 rounded-2xl flex items-center gap-3 shadow-2xl backdrop-blur-md"
            >
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Check className="w-4 h-4" />
              </div>
              <div>
                <span className="block text-xs font-mono font-bold text-white uppercase tracking-wider">
                  Cabinet Modified
                </span>
                <span className="block text-[11px] text-gray-400 mt-0.5">
                  {toastMessage}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {/* MULTI-MEDIA BENTO GRID & IMAGE CAROUSEL */}
          <motion.div
            key="portfolio-cabinet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8 animate-fade-in"
          >
            {/* Filtering tabs */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setFilterCategory(cat);
                      setActiveProjectIdx(0);
                      setActiveImageIdx(0);
                    }}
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

              {/* Bento Grid: Left details list, Right image carousel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* 5 Columns: Projects Selector & Descriptions */}
                <div className="lg:col-span-5 flex flex-col gap-4">
                  {filteredProjects.length === 0 ? (
                    <div className="h-full rounded-2xl border border-gray-800 bg-gray-950 flex flex-col items-center justify-center p-8 text-center">
                      <p className="text-gray-500 text-sm">No confidential files match this query.</p>
                    </div>
                  ) : (
                    filteredProjects.map((proj, idx) => {
                      const isSelected = activeProject.id === proj.id;
                      return (
                        <div
                          key={proj.id}
                          onClick={() => handleSelectProject(idx)}
                          className={`p-5 rounded-2xl border cursor-pointer transition-all duration-300 text-left relative overflow-hidden group ${
                            isSelected
                              ? "bg-gradient-to-b from-[#0a0f22] to-[#04060c] border-blue-500/80 shadow-xl"
                              : "bg-[#04060c]/80 border-gray-800/80 hover:border-gray-700 hover:bg-gray-900/40"
                          }`}
                        >
                          {isSelected && (
                            <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-gradient-to-b from-blue-500 to-indigo-500" />
                          )}
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-[10px] font-mono font-bold text-blue-400 uppercase tracking-wider">
                              {proj.category}
                            </span>
                            <span className="text-[10px] font-mono text-gray-500">
                              {proj.agency}
                            </span>
                          </div>
                          <h4 className="text-sm font-display font-extrabold text-white group-hover:text-blue-400 transition-colors">
                            {proj.title}
                          </h4>
                          <p className="text-xs text-gray-400 font-light line-clamp-2 leading-relaxed mt-2">
                            {proj.description}
                          </p>

                          {isSelected && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              className="pt-4 border-t border-gray-900 mt-4 space-y-3 animate-fade-in"
                            >
                              {/* Direct tag visualizers */}
                              <div className="flex flex-wrap gap-1.5">
                                {proj.tags.map((tag, tIdx) => (
                                  <span
                                    key={tIdx}
                                    className="text-[9px] font-mono font-semibold bg-gray-950 border border-gray-850 px-2 py-0.5 rounded-md text-gray-400"
                                  >
                                    #{tag}
                                  </span>
                                ))}
                              </div>

                              {/* Verified deliverable metrics */}
                              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold">
                                <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>Verified Outcome: {proj.metrics}</span>
                              </div>
                            </motion.div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                {/* 7 Columns: Immersive IMAGE CAROUSEL with Custom Studio Upload Simulator */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  {/* Interactive Carousel Frame */}
                  <div className="w-full bg-gradient-to-b from-[#090d19] to-[#04060c] border border-gray-800/80 rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 to-indigo-500 z-10" />

                    {/* Image Viewport & Action Buttons */}
                    <div className="relative h-[250px] sm:h-[320px] md:h-[380px] rounded-xl border border-gray-850 bg-gray-950 overflow-hidden group">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={activeImageIdx}
                          src={activeProject.images[activeImageIdx]}
                          alt={`${activeProject.title} frame ${activeImageIdx + 1}`}
                          className="w-full h-full object-cover object-center"
                          initial={{ opacity: 0, scale: 1.02 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.4 }}
                          referrerPolicy="no-referrer"
                        />
                      </AnimatePresence>

                      {/* Overlays */}
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-transparent to-transparent pointer-events-none" />

                      {/* Floating big top text inside image */}
                      <div className="absolute top-4 left-4 z-20 pointer-events-none bg-gray-950/75 border border-gray-800/80 backdrop-blur-md px-3 py-1.5 rounded-xl">
                        <span className="text-xs sm:text-sm font-display font-black tracking-tight text-white uppercase flex items-center gap-1.5">
                          <Film className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
                          SWANAYA MEDIA ENTERPRISES
                        </span>
                      </div>

                      {/* Custom indicator badge for custom added photos */}
                      {activeProject.images[activeImageIdx]?.includes("1783248817156") && (
                        <div className="absolute top-4 right-4 z-20 bg-emerald-500/80 text-white font-mono text-[9px] font-bold px-2 py-1 rounded shadow-lg backdrop-blur-sm animate-pulse">
                          Aadithyan Menon Uploaded Image
                        </div>
                      )}

                      {/* Autoplay status bar */}
                      {isAutoplay && (
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-900 z-20">
                          <div 
                            className="h-full bg-blue-500 transition-all ease-linear"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      )}

                      {/* Navigation Overlays */}
                      <button
                        onClick={handlePrevImage}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-gray-950/80 border border-gray-800 hover:border-gray-700 hover:bg-gray-900 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer z-10"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>

                      <button
                        onClick={handleNextImage}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-gray-950/80 border border-gray-800 hover:border-gray-700 hover:bg-gray-900 flex items-center justify-center text-gray-400 hover:text-white transition-all cursor-pointer z-10"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>

                      {/* Indicator bullets on image bottom */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10 bg-gray-950/45 px-3 py-1 rounded-full backdrop-blur-xs">
                        {activeProject.images.map((_, imgIdx) => (
                          <button
                            key={imgIdx}
                            onClick={() => {
                              setActiveImageIdx(imgIdx);
                              setProgress(0);
                            }}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              activeImageIdx === imgIdx ? "w-6 bg-blue-500" : "w-1.5 bg-gray-500"
                            }`}
                            aria-label={`Go to image slide ${imgIdx + 1}`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Interactive Autoplay & Reset Toolbar */}
                    <div className="flex items-center justify-between gap-4 mt-4 px-1">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setIsAutoplay(!isAutoplay)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                            isAutoplay 
                              ? "bg-blue-500/15 border-blue-500/30 text-blue-400"
                              : "bg-gray-950 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700"
                          }`}
                        >
                          {isAutoplay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                          <span>{isAutoplay ? "Auto-Animated ON" : "Autoplay OFF"}</span>
                        </button>

                        <button
                          onClick={handleResetCarousel}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-950 hover:bg-gray-900 border border-gray-800 text-[11px] font-mono font-bold text-gray-400 hover:text-white rounded-xl transition-all cursor-pointer"
                          title="Reset active carousels to default images"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Reset Carousel</span>
                        </button>
                      </div>

                      <div className="text-[10px] font-mono text-gray-500 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-ping" />
                        <span>Autopacing • 4s Interval</span>
                      </div>
                    </div>

                    {/* Details bottom text footer */}
                    <div className="pt-6 mt-6 border-t border-gray-900/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">
                          {activeProject.title}
                        </h4>
                        <p className="text-xs text-gray-400 mt-1 font-light">
                          Confidential Project Media Frame {activeImageIdx + 1} of {activeProject.images.length}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-gray-500">
                          Clearance Verified • Swanaya HQ
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* CAROUSEL STUDIO: ADD CUSTOM IMAGES */}
                  <div className="w-full bg-[#04060c] border border-gray-850 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-blue-500/[0.01] pointer-events-none" />
                    
                    <div className="flex items-center justify-between mb-4 border-b border-gray-900 pb-3">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
                        <h4 className="text-xs font-mono font-extrabold text-white uppercase tracking-widest">
                          Carousel Studio • Custom Image Injector
                        </h4>
                      </div>
                      <span className="text-[9px] font-mono text-blue-400 font-semibold uppercase tracking-wider bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                        Dynamic Cabinet Tool
                      </span>
                    </div>

                    {/* Preset upload options */}
                    <div className="space-y-4">
                      <p className="text-xs text-gray-400 leading-relaxed font-light">
                        Select one of our verified workspace presets or paste any custom web image URL to seamlessly inject it into the active project&apos;s live carousel!
                      </p>

                      <div>
                        <span className="block text-[10px] font-mono uppercase tracking-widest text-gray-500 font-bold mb-2">
                          1. Choose Dynamic Presets (Includes Uploaded Image):
                        </span>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {/* Option 1: Aadithyan Menon standing in front of SWANAYA MEDIA ENTERPRISES wall */}
                          <button
                            onClick={() => handleAddImage("/src/assets/images/swanaya_brand_bg_1783248817156.jpg")}
                            className="p-2 bg-gray-950 hover:bg-gray-900 border border-gray-800 hover:border-gray-700 rounded-xl flex items-center gap-2.5 text-left transition-all group cursor-pointer"
                          >
                            <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-gray-850">
                              <img 
                                src="/src/assets/images/swanaya_brand_bg_1783248817156.jpg" 
                                alt="Aadithyan M Menon" 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="overflow-hidden">
                              <span className="block text-[10px] font-bold text-white uppercase truncate">
                                Aadithyan Photo
                              </span>
                              <span className="block text-[8px] font-mono text-indigo-400 uppercase tracking-wider">
                                Uploaded Image
                              </span>
                            </div>
                          </button>

                          {/* Option 2: VFX and CGI Lab */}
                          <button
                            onClick={() => handleAddImage("/src/assets/images/ai_research_bg_1783248831634.jpg")}
                            className="p-2 bg-gray-950 hover:bg-gray-900 border border-gray-800 hover:border-gray-700 rounded-xl flex items-center gap-2.5 text-left transition-all group cursor-pointer"
                          >
                            <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-gray-850">
                              <img 
                                src="/src/assets/images/ai_research_bg_1783248831634.jpg" 
                                alt="VFX CGI Lab" 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="overflow-hidden">
                              <span className="block text-[10px] font-bold text-white uppercase truncate">
                                AI Research Lab
                              </span>
                              <span className="block text-[8px] font-mono text-blue-400 uppercase tracking-wider">
                                3D render Preset
                              </span>
                            </div>
                          </button>

                          {/* Option 3: High-end production rig */}
                          <button
                            onClick={() => handleAddImage("/src/assets/images/video_production_bg_1783248849428.jpg")}
                            className="p-2 bg-gray-950 hover:bg-gray-900 border border-gray-800 hover:border-gray-700 rounded-xl flex items-center gap-2.5 text-left transition-all group cursor-pointer"
                          >
                            <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-gray-850">
                              <img 
                                src="/src/assets/images/video_production_bg_1783248849428.jpg" 
                                alt="Production Rig" 
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="overflow-hidden">
                              <span className="block text-[10px] font-bold text-white uppercase truncate">
                                Video Production
                              </span>
                              <span className="block text-[8px] font-mono text-emerald-400 uppercase tracking-wider">
                                Studio Cam Preset
                              </span>
                            </div>
                          </button>
                        </div>
                      </div>

                      {/* Custom input option */}
                      <div className="border-t border-gray-900/80 pt-4">
                        <label className="block text-[10px] font-mono uppercase tracking-widest text-gray-500 font-bold mb-1.5">
                          2. Or Paste any Custom Image Web URL:
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="url"
                            value={customUrl}
                            onChange={(e) => setCustomUrl(e.target.value)}
                            placeholder="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format..."
                            className="flex-1 px-3 py-2 bg-gray-950 border border-gray-800 focus:border-blue-500 focus:outline-none rounded-xl text-xs text-white font-sans"
                          />
                          <button
                            onClick={() => {
                              if (customUrl.trim()) {
                                handleAddImage(customUrl);
                              }
                            }}
                            disabled={!customUrl.trim()}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-[11px] font-mono font-bold uppercase rounded-xl transition-all cursor-pointer flex items-center gap-1 shrink-0"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add URL</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
