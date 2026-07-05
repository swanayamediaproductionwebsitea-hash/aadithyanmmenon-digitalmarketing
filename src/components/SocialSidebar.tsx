import React from "react";
import { motion } from "motion/react";
import { Instagram, Twitter, Youtube, MessageSquare, ArrowUpRight } from "lucide-react";

export default function SocialSidebar() {
  const socials = [
    {
      name: "Instagram",
      icon: <Instagram className="w-5 h-5" />,
      url: "https://www.instagram.com/aadithyan_m_menon/",
      color: "hover:text-pink-500 hover:bg-pink-500/10 hover:border-pink-500/30",
      tooltipColor: "bg-pink-500",
      desc: "@aadithyan_m_menon"
    },
    {
      name: "Twitter / X",
      icon: <Twitter className="w-5 h-5" />,
      url: "https://twitter.com/",
      color: "hover:text-blue-400 hover:bg-blue-400/10 hover:border-blue-400/30",
      tooltipColor: "bg-blue-400",
      desc: "Connect on X"
    },
    {
      name: "YouTube",
      icon: <Youtube className="w-5 h-5" />,
      url: "https://youtube.com/",
      color: "hover:text-rose-500 hover:bg-rose-500/10 hover:border-rose-500/30",
      tooltipColor: "bg-rose-500",
      desc: "Swanaya Media Channel"
    }
  ];

  return (
    <div className="fixed right-4 md:right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-4">
      {/* Decorative vertical line */}
      <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-gray-800 to-gray-800" />

      {/* Social Icons Container */}
      <div className="flex flex-col gap-3 p-2 bg-gray-950/75 border border-gray-850 backdrop-blur-md rounded-2xl shadow-2xl relative">
        <div className="absolute inset-0 bg-blue-500/5 rounded-2xl blur-xl pointer-events-none" />
        
        {socials.map((social) => (
          <div key={social.name} className="relative group">
            <motion.a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`w-10 h-10 rounded-xl flex items-center justify-center text-gray-400 border border-transparent transition-all duration-300 cursor-pointer ${social.color}`}
            >
              {social.icon}
            </motion.a>

            {/* Glowing Tooltip */}
            <div className="absolute right-12 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
              <div className="px-3 py-1.5 rounded-xl bg-gray-950/95 border border-gray-800 text-right whitespace-nowrap shadow-xl">
                <span className="block text-[10px] font-mono font-bold text-white tracking-wider uppercase">
                  {social.name}
                </span>
                <span className="block text-[9px] font-mono text-gray-400 mt-0.5 flex items-center gap-1 justify-end">
                  {social.desc}
                  <ArrowUpRight className="w-2.5 h-2.5 text-gray-500" />
                </span>
              </div>
              {/* Tooltip triangle */}
              <div className="w-1.5 h-1.5 bg-gray-950 border-r border-t border-gray-800 rotate-45 -ml-[4px]" />
            </div>
          </div>
        ))}
      </div>

      {/* Decorative vertical line */}
      <div className="w-[1px] h-12 bg-gradient-to-t from-transparent via-gray-800 to-gray-800" />
    </div>
  );
}
