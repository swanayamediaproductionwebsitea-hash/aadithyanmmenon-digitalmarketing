import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Sliders, Sparkles, Plus, Check, ArrowRight, Video, Brain, Film, LineChart, Compass } from "lucide-react";

interface ServiceItem {
  id: string;
  name: string;
  desc: string;
  category: string;
  icon: React.ReactNode;
}

interface ProjectEstimatorProps {
  onQuoteSubmit: (selectedServices: string[], timelineTier: string) => void;
}

export default function ProjectEstimator({ onQuoteSubmit }: ProjectEstimatorProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(["video", "ai"]);
  const [timeline, setTimeline] = useState<string>("Standard (4-6 weeks)");
  const [complexity, setComplexity] = useState(40);

  const services: ServiceItem[] = [
    {
      id: "video",
      name: "Cinematic Video Production",
      desc: "Promotional commercial, storytelling, drone visual captures.",
      category: "Swanaya Media",
      icon: <Video className="w-4 h-4 text-blue-400" />,
    },
    {
      id: "ai",
      name: "AI & Workflow Automation",
      desc: "Prompt setups, content creation pipelines, ElevenLabs/Midjourney.",
      category: "AI Consulting",
      icon: <Brain className="w-4 h-4 text-indigo-400" />,
    },
    {
      id: "cgi",
      name: "CGI & 3D Visualizations",
      desc: "3D product assets, post VFX, custom editing layout, motion graphics.",
      category: "Chikku Media",
      icon: <Film className="w-4 h-4 text-purple-400" />,
    },
    {
      id: "marketing",
      name: "Performance Marketing & Ads",
      desc: "Meta Ads campaign manager, Google PPC, social branding copy.",
      category: "Consulting",
      icon: <LineChart className="w-4 h-4 text-emerald-400" />,
    },
    {
      id: "hospitality",
      name: "Hospitality Branding Strategy",
      desc: "Luxury customer journey blueprints, resort branding manuals.",
      category: "Specialized",
      icon: <Compass className="w-4 h-4 text-amber-400" />,
    },
  ];

  const handleToggle = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    // Dynamic complexity calculator
    let count = selectedIds.length;
    let multiplier = 20;
    if (timeline.includes("Express")) multiplier = 30;
    if (timeline.includes("Extended")) multiplier = 15;
    
    setComplexity(Math.min(count * multiplier, 100));
  }, [selectedIds, timeline]);

  const getDeliverablesCount = () => {
    let base = 0;
    if (selectedIds.includes("video")) base += 3; // Video edit, raw assets, transcripts
    if (selectedIds.includes("ai")) base += 5; // Custom prompts, voice files, pipeline SOPs
    if (selectedIds.includes("cgi")) base += 2; // 3D renders, VFX composites
    if (selectedIds.includes("marketing")) base += 4; // Ad sets, copies, target audiences
    if (selectedIds.includes("hospitality")) base += 3; // Brand manuals, checklist files
    return base;
  };

  const handleDraftInquiry = () => {
    const selectedNames = services
      .filter((s) => selectedIds.includes(s.id))
      .map((s) => s.name);
    onQuoteSubmit(selectedNames, timeline);
  };

  return (
    <section id="estimator" className="py-24 px-6 relative bg-gradient-to-b from-[#030712] to-[#04060c] overflow-hidden">
      {/* Glow overlay */}
      <div className="absolute top-1/3 left-1/10 w-96 h-96 bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="font-mono text-xs text-indigo-400 font-semibold tracking-widest uppercase mb-2">
            05 / Service Configuration
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Consultation Blueprint Planner
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-4 mx-auto" />
          <p className="text-gray-400 text-sm sm:text-base font-light max-w-2xl mx-auto mt-4">
            Pre-configure your campaign objectives and asset requirements to estimate scope complexity before scheduling a consultation call.
          </p>
        </div>

        {/* Workspace Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column: Selector Form (7 columns) */}
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2 mb-2">
                <Sliders className="w-4 h-4 text-indigo-400" />
                Select Services Included
              </h3>

              {/* Service Cards list */}
              <div className="space-y-3">
                {services.map((service) => {
                  const isChecked = selectedIds.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      id={`estimator-toggle-${service.id}`}
                      onClick={() => handleToggle(service.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 cursor-pointer group ${
                        isChecked
                          ? "bg-gradient-to-r from-indigo-950/20 to-gray-900 border-indigo-500/50 shadow-md shadow-indigo-500/5"
                          : "bg-[#060a14]/60 border-gray-800/60 hover:border-gray-700/80 hover:bg-[#090e1c]/60"
                      }`}
                    >
                      {/* Checkbox indicator */}
                      <div
                        className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 transition-all ${
                          isChecked
                            ? "bg-indigo-600 border-indigo-500 text-white"
                            : "border-gray-700 bg-gray-950 text-transparent"
                        }`}
                      >
                        <Check className="w-4 h-4" />
                      </div>

                      {/* Icon */}
                      <div className="w-10 h-10 rounded-lg bg-gray-950 flex items-center justify-center border border-gray-800 shrink-0">
                        {service.icon}
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-semibold text-sm text-white truncate group-hover:text-indigo-300 transition-colors">
                            {service.name}
                          </h4>
                          <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">
                            {service.category}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 truncate mt-0.5 font-light">{service.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Timeline selector */}
            <div className="pt-4">
              <label className="block text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2 font-bold">
                Target Project Timeline
              </label>
              <div className="grid grid-cols-3 gap-3">
                {["Express (1-2 weeks)", "Standard (4-6 weeks)", "Extended Partnership"].map((t) => (
                  <button
                    key={t}
                    id={`estimator-timeline-${t.split(' ')[0].toLowerCase()}`}
                    type="button"
                    onClick={() => setTimeline(t)}
                    className={`px-3 py-3 border rounded-xl text-xs font-semibold text-center cursor-pointer transition-all ${
                      timeline === t
                        ? "bg-indigo-600/10 border-indigo-500 text-indigo-400 font-bold"
                        : "bg-gray-950 border-gray-800/80 text-gray-400 hover:text-white hover:border-gray-700"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Calculated Proposal Card (5 columns) */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl border border-gray-800/80 bg-gradient-to-b from-[#090d19] to-[#04060b] p-6 md:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-gray-800 pb-4">
                  <span className="font-mono text-xs text-indigo-400 font-bold uppercase tracking-wider">
                    Proposal Index
                  </span>
                  <span className="text-xs font-mono text-gray-500">AMM • Estimate</span>
                </div>

                {/* Complexity Tier Slider display */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-gray-300">
                    <span>Creative Velocity Level:</span>
                    <span className="font-mono font-bold text-white text-sm">{complexity}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-950 border border-gray-900 rounded-full overflow-hidden p-[2px]">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                      style={{ width: `${complexity}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-gray-400 font-light mt-1">
                    {complexity < 40
                      ? "Light weight — suitable for single branding launches."
                      : complexity < 75
                      ? "Mid level campaign — combines cinematic elements with marketing setups."
                      : "High complexity partnership — full-scale cinematic media production paired with AI pipeline setups."}
                  </p>
                </div>

                {/* Calculated deliverables estimation details */}
                <div className="pt-4 border-t border-gray-850 space-y-3">
                  <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400 mb-2">
                    Estimated Assets Pack
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-950/80 rounded-xl border border-gray-900">
                      <p className="font-mono text-lg font-bold text-white">{getDeliverablesCount()}</p>
                      <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mt-0.5">
                        Deliverable Units
                      </p>
                    </div>
                    <div className="p-3 bg-gray-950/80 rounded-xl border border-gray-900">
                      <p className="font-mono text-sm font-bold text-white truncate">
                        {selectedIds.length > 0 ? `${selectedIds.length} Pillars` : "None"}
                      </p>
                      <p className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider mt-1">
                        Active Disciplines
                      </p>
                    </div>
                  </div>
                </div>

                {/* Deliverables lists based on toggled selections */}
                <div className="pt-2">
                  <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-400 mb-2">
                    Active Deliverables Breakdown
                  </h4>
                  <div className="max-h-[120px] overflow-y-auto space-y-1.5 custom-scrollbar pr-1">
                    {selectedIds.length === 0 ? (
                      <p className="text-xs text-gray-500 italic">Please select at least one service above...</p>
                    ) : (
                      selectedIds.map((id) => {
                        const s = services.find((item) => item.id === id);
                        return (
                          <div key={id} className="flex items-center gap-2 text-xs text-gray-300">
                            <span className="w-1 h-1 bg-indigo-400 rounded-full shrink-0" />
                            <span className="font-light truncate">{s?.name} Campaign Pack</span>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>

              {/* Inquiry Action */}
              <div className="pt-6 mt-6 border-t border-gray-800">
                <button
                  id="estimator-submit"
                  onClick={handleDraftInquiry}
                  disabled={selectedIds.length === 0}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-sm active:scale-[0.98] transition-all"
                >
                  <Sparkles className="w-4 h-4 text-blue-200 animate-pulse" />
                  Draft Inquiry Proposal
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
