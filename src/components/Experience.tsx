import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, Calendar, ChevronRight, CheckCircle, Video, Camera, Sparkles, Building } from "lucide-react";

export default function Experience() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const experiences = [
    {
      title: "Founder & Creative Director",
      company: "Swanaya Media Production",
      period: "Present",
      badge: "Media Enterprise",
      logoLetter: "S",
      logoColor: "from-blue-600 to-cyan-500",
      bgImage: "/src/assets/images/swanaya_brand_bg_1783248817156.jpg",
      description: [
        "Leading creative strategy, commercial advertising campaigns, and media production workflows.",
        "Directing commercial photography, high-end cinematic video production, and drone visual capture.",
        "Developing AI-assisted content creation pipelines, prompt engineering guidelines, and automated branding assets.",
        "Providing digital marketing consulting to startups, established brands, and tourism enterprises in Kerala.",
      ],
      skills: ["Creative Direction", "AI Content Creation", "Commercial Photography", "Drone Visuals", "Brand Strategy"],
    },
    {
      title: "Co-Founder",
      company: "Chikku Media Production",
      period: "Present",
      badge: "Production Studio",
      logoLetter: "C",
      logoColor: "from-indigo-600 to-purple-500",
      bgImage: "/src/assets/images/video_production_bg_1783248849428.jpg",
      description: [
        "Managing production planning, post-production timelines, and asset creation pipelines.",
        "Directing visual effects (VFX), high-fidelity editing, and advanced motion graphics configurations.",
        "Designing CGI product visualizations, 3D animations, and immersive digital content layouts.",
        "Overseeing technical workflows for video deliverables, color grading, and audio mastering.",
      ],
      skills: ["Video Editing", "VFX & Motion Graphics", "3D Animation", "CGI Content", "Post-Production"],
    },
    {
      title: "Digital Operations & Brand Consultant",
      company: "Anhad Vibes Studios",
      period: "Consultant",
      badge: "Branding Studio",
      logoLetter: "A",
      logoColor: "from-purple-600 to-pink-500",
      description: [
        "Architecting comprehensive social media marketing campaigns and commercial branding assets.",
        "Configuring AI-powered content workflows to maximize marketing copy throughput.",
        "Structuring performance marketing campaigns (Meta Ads & Google Ads) targeting brand conversion.",
        "Delivering strategic creative design and editorial copywriting plans for premium lifestyle brands.",
      ],
      skills: ["Social Media Strategy", "Meta Ads", "Performance Marketing", "Content Marketing", "AI Productivity"],
    },
    {
      title: "Guest Relations Specialist",
      company: "Raga Munnar",
      period: "Hospitality Management",
      badge: "Premium Resort",
      logoLetter: "R",
      logoColor: "from-emerald-600 to-teal-500",
      description: [
        "Delivered premium guest experiences and hospitality operations management in Munnar, Kerala.",
        "Strengthened interpersonal communication, luxury customer engagement, and conflict resolution skills.",
        "Assisted in hospitality marketing, resort branding, and guest service standard designs.",
      ],
      skills: ["Hospitality Marketing", "Customer Engagement", "Guest Relations", "Communication", "Service Design"],
    },
  ];

  return (
    <section id="experience" className="py-24 px-6 relative bg-gradient-to-b from-[#050914] to-[#030712] overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16">
          <p className="font-mono text-xs text-indigo-400 font-semibold tracking-widest uppercase mb-2">
            02 / Journey & Ventures
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional Experience
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-4 mx-auto md:mx-0" />
        </div>

        {/* Master Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Navigation Tabs (5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            {experiences.map((exp, idx) => {
              const isSelected = selectedIdx === idx;
              return (
                <button
                  key={idx}
                  id={`experience-tab-${idx}`}
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left p-5 rounded-xl border transition-all duration-300 flex items-center gap-4 group cursor-pointer ${
                    isSelected
                      ? "bg-gradient-to-r from-gray-900 to-gray-900/40 border-indigo-500/50 shadow-lg shadow-indigo-500/5"
                      : "bg-[#060a14]/60 border-gray-800/60 hover:border-gray-700 hover:bg-[#090e1c]/60"
                  }`}
                >
                  {/* Logo Indicator */}
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${exp.logoColor} flex items-center justify-center font-display font-bold text-white text-base shadow-md group-hover:scale-105 transition-transform`}
                  >
                    {exp.logoLetter}
                  </div>

                  {/* Metadata */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest font-semibold">
                        {exp.period}
                      </span>
                      <span className="text-[9px] font-mono text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded uppercase font-semibold">
                        {exp.badge}
                      </span>
                    </div>
                    <h3 className="font-semibold text-sm text-white truncate mt-1 group-hover:text-indigo-300 transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-xs text-gray-400 truncate mt-0.5">{exp.company}</p>
                  </div>

                  <ChevronRight
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      isSelected ? "translate-x-1 text-indigo-400" : "group-hover:translate-x-0.5"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Details Panel (7 columns) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIdx}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border border-gray-800/80 bg-gradient-to-b from-[#090e1c] to-[#04060c] p-6 md:p-8 shadow-2xl relative overflow-hidden"
              >
                {/* Accent ambient lighting */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />

                {/* Cover visual asset if configured */}
                {experiences[selectedIdx].bgImage && (
                  <div className="relative w-full h-44 rounded-xl overflow-hidden mb-6 border border-gray-800/60 group">
                    <img
                      src={experiences[selectedIdx].bgImage}
                      alt={experiences[selectedIdx].company}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="text-[9px] font-mono text-blue-300 bg-blue-500/20 px-2 py-0.5 rounded font-semibold uppercase tracking-widest border border-blue-500/30">
                        SV-Asset Visual
                      </span>
                    </div>
                  </div>
                )}

                {/* Venture Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-xl md:text-2xl font-display font-extrabold text-white leading-tight">
                      {experiences[selectedIdx].title}
                    </h3>
                    <p className="text-sm font-semibold text-indigo-400 mt-1 flex items-center gap-1.5">
                      <Building className="w-4 h-4" />
                      {experiences[selectedIdx].company}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-gray-400 bg-gray-950 px-3 py-1.5 rounded-lg border border-gray-800/60 self-start sm:self-center">
                    <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                    {experiences[selectedIdx].period}
                  </div>
                </div>

                {/* Core Contributions */}
                <div className="space-y-4 mb-8">
                  <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400">
                    Core Accomplishments
                  </h4>
                  <ul className="space-y-3.5">
                    {experiences[selectedIdx].description.map((desc, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed font-light">
                        <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Associated Competencies */}
                <div>
                  <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400 mb-3.5">
                    Target Skills / Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {experiences[selectedIdx].skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-950 hover:bg-gray-900 border border-gray-800/80 rounded-lg text-xs font-medium text-gray-300 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
