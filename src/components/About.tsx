import { motion } from "motion/react";
import { GraduationCap, Award, Compass, Languages, Globe, Target, Sparkles, MapPin } from "lucide-react";

export default function About() {
  const languages = [
    { name: "English", level: "Professional" },
    { name: "Malayalam", level: "Native / Mother Tongue" },
    { name: "Hindi", level: "Conversational" },
    { name: "German", level: "Basic" },
  ];

  const certifications = [
    "Artificial Intelligence Certification",
    "Prompt Engineering Mastery",
    "Digital Marketing Strategy",
    "Content Strategy & Operations",
    "AI Productivity Tools & Workflows",
  ];

  const education = [
    {
      degree: "Bachelor of Vocation (B.Voc) — Tourism Administration & Hospitality",
      institution: "Mahatma Gandhi University (MGU), Kerala",
      status: "Currently Pursuing",
      desc: "Analyzing hospitality trends, modern branding, customer relations, and integrating travel tech automation.",
    },
    {
      degree: "Higher Secondary — Humanities Focus",
      institution: "Brahmanandodayam Higher Secondary School, Kalady",
      status: "Completed",
      desc: "Foundational study in social sciences, public communication, and cultural studies.",
    },
  ];

  return (
    <section id="about" className="py-24 px-6 relative bg-gradient-to-b from-[#030712] to-[#050914] overflow-hidden">
      {/* Visual background lights */}
      <div className="absolute top-1/3 right-1/10 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/10 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16">
          <p className="font-mono text-xs text-blue-400 font-semibold tracking-widest uppercase mb-2">
            01 / Professional Profile
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About Aadithyan M. Menon
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mt-4 mx-auto md:mx-0" />
        </div>

        {/* Widescreen Executive Workspace Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 relative rounded-2xl border border-gray-800/80 overflow-hidden shadow-2xl bg-[#04060b] group"
        >
          {/* Accent lighting bar top */}
          <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 z-10" />

          <div className="relative w-full h-[240px] sm:h-[350px] md:h-[450px] lg:h-[500px] overflow-hidden">
            <img
              src="/src/assets/images/swanaya_brand_bg_1783248817156.jpg"
              alt="Aadithyan M. Menon - Founder & Creative Director of Swanaya Media Enterprises"
              className="w-full h-full object-cover object-center group-hover:scale-[1.01] transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Dark gradient overlay covering the bottom and sides for premium cinematic contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/30 to-transparent" />

            {/* Top Big Title Overlay */}
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 pointer-events-none">
              <motion.h2
                initial={{ opacity: 0, y: -25 }}
                whileInView={{ opacity: 0.95, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black tracking-tighter text-white uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] leading-none"
              >
                SWANAYA
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 0.8, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-[0.3em] text-blue-400 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] mt-1 sm:mt-2"
              >
                MEDIA ENTERPRISES
              </motion.p>
            </div>
          </div>

          {/* Title overlay details inside banner bottom */}
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 z-10">
            <div>
              <p className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider text-blue-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-blue-400 animate-bounce" />
                HQ Operations • Ernakulam, Kerala
              </p>
              <h3 className="text-base sm:text-xl md:text-2xl font-display font-extrabold text-white mt-1">
                Aadithyan M. Menon inside Swanaya Media Enterprises HQ
              </h3>
            </div>
            <div className="shrink-0 flex items-center gap-1.5 px-3 py-1 rounded-xl bg-gray-950/80 border border-gray-800 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span className="text-[10px] sm:text-xs font-mono text-gray-300 font-semibold uppercase tracking-wider">
                Creative Directing & Strategy
              </span>
            </div>
          </div>
        </motion.div>

        {/* Narrative & Mission Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Block - Bio Narrative */}
          <div className="lg:col-span-7 space-y-6 text-gray-300 text-base leading-relaxed font-light">
            <p>
              I am a media entrepreneur, AI researcher, creative director, and digital marketing consultant based in{" "}
              <strong className="font-medium text-white">Ernakulam, Kerala</strong>. I believe that creativity and
              technology should work in perfect synergy to build experiences that inspire, engage, and deliver
              measurable business results.
            </p>
            <p>
              My work combines cinematic storytelling, artificial intelligence, automation, 3D visualization, commercial
              branding, and digital marketing. Whether it’s designing custom automated workflows or crafting commercial campaigns, I help brands establish an authoritative presence through digital narratives.
            </p>

            {/* Mission Card */}
            <div className="p-6 rounded-xl border border-gray-800/80 bg-gradient-to-r from-blue-950/20 to-indigo-950/20 mt-8 relative">
              <div className="absolute -top-3.5 left-6 px-3 py-1 bg-[#0b1021] border border-gray-800 text-xs font-mono font-medium text-blue-400 uppercase tracking-wider rounded-lg flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5" />
                My Mission
              </div>
              <p className="text-gray-200 italic font-normal text-sm sm:text-base leading-relaxed mt-2">
                "To build innovative digital experiences by combining creativity, artificial intelligence, cinematic
                storytelling, and strategic marketing, helping brands scale through technology-driven solutions."
              </p>
            </div>

            {/* Language Panel */}
            <div className="pt-6">
              <h3 className="text-lg font-display font-semibold text-white flex items-center gap-2 mb-4">
                <Languages className="w-5 h-5 text-blue-400" />
                Language Capabilities
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {languages.map((lang, idx) => (
                  <div key={idx} className="p-3.5 rounded-lg border border-gray-800/60 bg-[#070b13] text-center">
                    <p className="text-sm font-semibold text-white">{lang.name}</p>
                    <p className="text-[11px] font-mono text-gray-500 mt-1">{lang.level}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Block - Education & Certifications */}
          <div className="lg:col-span-5 space-y-8">
            {/* Education Cards */}
            <div className="space-y-4">
              <h3 className="text-lg font-display font-semibold text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-indigo-400" />
                Education & Training
              </h3>
              <div className="space-y-4">
                {education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl border border-gray-800/80 bg-gray-950/50 hover:border-gray-700/60 transition-colors duration-200"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono text-indigo-400 font-semibold uppercase bg-indigo-500/10 px-2 py-0.5 rounded">
                        {edu.status}
                      </span>
                    </div>
                    <h4 className="font-semibold text-sm text-white leading-snug">{edu.degree}</h4>
                    <p className="text-xs font-mono text-gray-400 mt-1">{edu.institution}</p>
                    <p className="text-xs text-gray-400 mt-2.5 font-light leading-relaxed">{edu.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Block */}
            <div className="space-y-4">
              <h3 className="text-lg font-display font-semibold text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-purple-400" />
                Professional Certifications
              </h3>
              <div className="p-5 rounded-xl border border-gray-800/80 bg-gray-950/50">
                <ul className="space-y-3">
                  {certifications.map((cert, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-xs text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-400 shrink-0" />
                      {cert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
