import { useState } from "react";
import { Brain, Video, Film, BarChart3, Plane, Sparkles, Check } from "lucide-react";

export default function Expertise() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const services = [
    {
      title: "AI & Workflow Automation",
      description: "Implementing state-of-the-art Generative AI models into business operations to automate copy generation, visual designing, and data retrieval.",
      icon: <Brain className="w-6 h-6 text-blue-400" />,
      features: [
        "Prompt Engineering (ChatGPT, Gemini, Claude)",
        "AI Image Generation (Midjourney, Flux, Firefly)",
        "AI Video Generation (Runway ML, Kling, Pika)",
        "Voice Over Automation (ElevenLabs)",
        "Workflow Automation & Tool Integration",
      ],
      color: "border-blue-500/30 hover:border-blue-500/60 shadow-blue-500/5",
    },
    {
      title: "Cinematic Video Production",
      description: "Directing high-end promotional videos, brand launch commercials, and commercial drone photography in Ernakulam and across Kerala.",
      icon: <Video className="w-6 h-6 text-indigo-400" />,
      features: [
        "Corporate Promotional Videos",
        "Commercial Drone Visuals",
        "Cinematic Product Videos",
        "Brand Identity Storytelling",
        "Pre-production Planning & Scripting",
      ],
      color: "border-indigo-500/30 hover:border-indigo-500/60 shadow-indigo-500/5",
    },
    {
      title: "CGI, 3D & Post-Production",
      description: "Post-production mastery including visual effects, motion graphics, color grading, and CGI product visualizations to build immersive content.",
      icon: <Film className="w-6 h-6 text-purple-400" />,
      features: [
        "VFX & Motion Graphics Editing",
        "3D Product CGI Visualizations",
        "High-fidelity Cinematic Editing",
        "Pro Color Grading & Audio Engineering",
        "Social Media Post-Production Workflows",
      ],
      color: "border-purple-500/30 hover:border-purple-500/60 shadow-purple-500/5",
    },
    {
      title: "Performance & Digital Marketing",
      description: "Data-driven advertising campaigns (Meta Ads, Google Ads) combined with premium brand consulting to capture high ROI conversions.",
      icon: <BarChart3 className="w-6 h-6 text-emerald-400" />,
      features: [
        "High-Converting Meta Ads Setup",
        "Google Ads & PPC Campaigns",
        "Creative Copywriting & SEO Plan",
        "Social Media Grid Management",
        "Performance Audits & Consulting",
      ],
      color: "border-emerald-500/30 hover:border-emerald-500/60 shadow-emerald-500/5",
    },
    {
      title: "Hospitality & Tourism Branding",
      description: "Developing custom hospitality branding frameworks and creative marketing campaigns designed for premium resorts, drawing on tourism foundations.",
      icon: <Plane className="w-6 h-6 text-amber-400" />,
      features: [
        "Tourism & Resort Marketing Plans",
        "Luxury Guest Journey Mapping",
        "Hospitality Social Media Grid Design",
        "PR & Resort Storytelling Materials",
        "Customer Experience Standardization",
      ],
      color: "border-amber-500/30 hover:border-amber-500/60 shadow-amber-500/5",
    },
  ];

  return (
    <section id="services" className="py-24 px-6 relative bg-gradient-to-b from-[#030712] to-[#04060c] overflow-hidden">
      {/* Background visual asset blur */}
      <div className="absolute top-1/4 right-1/10 w-96 h-96 bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/10 w-96 h-96 bg-purple-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="font-mono text-xs text-blue-400 font-semibold tracking-widest uppercase mb-2">
            03 / Expertise & Solutions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Consulting & Agency Services
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mt-4 mx-auto" />
          <p className="text-gray-400 text-sm sm:text-base font-light max-w-2xl mx-auto mt-4">
            We deliver highly specialized solutions tailored for forward-thinking enterprises, blending premium media creation with generative AI automation.
          </p>
        </div>

        {/* Services Grid (Bento style card layouts) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <div
                key={idx}
                id={`service-card-${idx}`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`p-6 md:p-8 rounded-2xl border bg-[#050914]/80 backdrop-blur-sm shadow-xl transition-all duration-300 flex flex-col justify-between relative group ${service.color} ${
                  isHovered ? "scale-[1.02] bg-[#070b19]/90" : ""
                }`}
              >
                {/* Glow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-indigo-500/[0.02] rounded-2xl pointer-events-none" />

                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gray-950 flex items-center justify-center border border-gray-800/80 group-hover:border-gray-700">
                      {service.icon}
                    </div>
                    <Sparkles className="w-4 h-4 text-gray-700 group-hover:text-blue-400 transition-colors animate-pulse" />
                  </div>

                  <h3 className="font-display font-extrabold text-lg text-white group-hover:text-blue-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs text-gray-400 mt-3 font-light leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Deliverables checklist */}
                <div className="mt-6 pt-5 border-t border-gray-800/60">
                  <h4 className="font-display font-bold text-[10px] uppercase tracking-widest text-gray-500 mb-3">
                    Deliverables Include
                  </h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs text-gray-300">
                        <Check className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span className="font-light">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
