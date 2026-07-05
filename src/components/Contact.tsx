import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, MapPin, Mail, Sparkles, RefreshCw, Globe, CheckCircle, ArrowUpRight } from "lucide-react";

interface ContactProps {
  prefilledServices: string[];
  prefilledTimeline: string;
  onClearPrefill: () => void;
}

export default function Contact({ prefilledServices, prefilledTimeline, onClearPrefill }: ContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("AI Automation & Strategy");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (prefilledServices.length > 0) {
      setProjectType("Custom Enterprise Solution");
      const serviceList = prefilledServices.join(", ");
      setMessage(
        `Hi Aadithyan,\n\nI configured a blueprint in your Project Planner and would like to get a proposal for the following services:\n- ${prefilledServices.join("\n- ")}\n\nTarget Timeline: ${prefilledTimeline}\n\nLet's schedule a consultation to discuss further!`
      );
    }
  }, [prefilledServices, prefilledTimeline]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || isSubmitting) return;

    setIsSubmitting(true);
    
    // Simulate API mail post
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
      onClearPrefill();
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 px-6 relative bg-gradient-to-b from-[#04060c] to-[#03020c] overflow-hidden">
      {/* Visual background lights */}
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16">
          <p className="font-mono text-xs text-blue-400 font-semibold tracking-widest uppercase mb-2">
            06 / Collaboration Hub
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let's Build Something Exceptional
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mt-4 mx-auto md:mx-0" />
        </div>

        {/* Form and Contact Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Block: Contact Details & Coordinates (5 columns) */}
          <div className="lg:col-span-5 space-y-8 text-gray-300 font-light text-sm sm:text-base leading-relaxed">
            <div className="space-y-4">
              <p>
                Whether it's deploying custom AI models, production branding, cinematic advertising, or consulting on operations, I am excited to collaborate on projects that push creative and technological boundaries.
              </p>
              <p>
                Fill out the form with your project details, and my team at Swanaya Media will prepare a custom proposal outline for your brand.
              </p>
            </div>

            {/* Address cards */}
            <div className="space-y-4">
              {/* Location */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-800/80 bg-gray-950/60">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-xs font-display text-white uppercase tracking-wider">
                    HQ Coordinates
                  </h4>
                  <p className="text-xs text-gray-400 mt-1">Ernakulam, Kerala, India</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-800/80 bg-gray-950/60">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-xs font-display text-white uppercase tracking-wider">
                    Inquiries Channel
                  </h4>
                  <p className="text-xs text-gray-400 mt-1">aadithyanmmenon432@gmail.com</p>
                </div>
              </div>
            </div>

            {/* Quick direct links */}
            <div className="pt-4 space-y-3">
              <h4 className="font-display font-bold text-xs uppercase tracking-widest text-gray-500">
                Ventures & Portfolios
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="p-3.5 border border-gray-900 bg-gray-950 hover:bg-gray-900 rounded-xl text-xs font-medium text-gray-300 flex items-center justify-between group transition-colors"
                >
                  Swanaya Media
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-blue-400 transition-colors" />
                </a>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="p-3.5 border border-gray-900 bg-gray-950 hover:bg-gray-900 rounded-xl text-xs font-medium text-gray-300 flex items-center justify-between group transition-colors"
                >
                  Chikku Media
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-indigo-400 transition-colors" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Block: Interactive Form (7 columns) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-gray-800/80 bg-gradient-to-b from-[#090d19] to-[#04060c] p-6 md:p-8 shadow-2xl relative">
              <div className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-blue-500 to-indigo-500" />

              <AnimatePresence mode="wait">
                {isSuccess ? (
                  /* Success feedback overlay */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-2">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-display font-extrabold text-white">
                      Message Dispatched
                    </h3>
                    <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
                      Thank you for your inquiry! Aadithyan's consulting team will analyze your requirements and get in touch with you at the email provided.
                    </p>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="px-6 py-2.5 bg-gray-900 border border-gray-800 text-xs text-gray-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  /* Form */
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {prefilledServices.length > 0 && (
                      <div className="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-between text-xs text-indigo-300">
                        <span className="flex items-center gap-1.5 font-medium">
                          <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
                          Planner config imported! ({prefilledServices.length} items)
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onClearPrefill();
                            setMessage("");
                          }}
                          className="font-mono underline text-[10px] text-indigo-400 hover:text-indigo-300"
                        >
                          Clear
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 font-bold">
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Rahul Nair"
                          className="w-full px-4 py-3 bg-gray-950 border border-gray-800 focus:border-blue-500 focus:outline-none rounded-xl text-sm text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 font-bold">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="e.g. rahul@brand.com"
                          className="w-full px-4 py-3 bg-gray-950 border border-gray-800 focus:border-blue-500 focus:outline-none rounded-xl text-sm text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 font-bold">
                        Partnership Model
                      </label>
                      <select
                        id="contact-type"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-950 border border-gray-800 focus:border-blue-500 focus:outline-none rounded-xl text-sm text-white"
                      >
                        <option>AI Automation & Strategy</option>
                        <option>Cinematic Media Production</option>
                        <option>3D Animation & CGI Composite</option>
                        <option>Performance Marketing Consulting</option>
                        <option>Custom Enterprise Solution</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 font-bold">
                        Message & Scope Description
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Detail your digital marketing challenge or cinematic visual asset needs..."
                        className="w-full px-4 py-3 bg-gray-950 border border-gray-800 focus:border-blue-500 focus:outline-none rounded-xl text-sm text-white placeholder-gray-500 resize-none font-sans"
                      />
                    </div>

                    <button
                      id="contact-submit"
                      type="submit"
                      disabled={isSubmitting || !name.trim() || !email.trim()}
                      className="w-full py-4 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 transition-all cursor-pointer active:scale-[0.98]"
                    >
                      {isSubmitting ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Dispatching Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Inquiry Message</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
