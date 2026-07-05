import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Brain, Send, RefreshCw, Sparkles, MessageSquare, Megaphone, Terminal, Cpu, Info } from "lucide-react";
import { ChatMessage, CampaignResult } from "../types";

export default function Playground() {
  const [activeTab, setActiveTab] = useState<"chat" | "campaign">("chat");

  // Chatbot State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "ai",
      content: "Namaskaram! I am Aadithyan's AI Clone. Ask me anything about my creative direction, Swanaya Media, AI workflow consultation, or my experience here in Kerala!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [userInput, setUserInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Campaign Generator State
  const [prodName, setProdName] = useState("");
  const [prodDesc, setProdDesc] = useState("");
  const [platform, setPlatform] = useState("Meta Ads Copy");
  const [tone, setTone] = useState("Cinematic & Bold");
  const [isCampaignLoading, setIsCampaignLoading] = useState(false);
  const [campaignOutput, setCampaignOutput] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingPhrases = [
    "Analyzing target audience psychology...",
    "Injecting Swanaya creative visual cues...",
    "Engineering optimal campaign prompts...",
    "Structuring high-converting narrative hook...",
    "Generating output blueprint...",
  ];

  useEffect(() => {
    if (activeTab === "chat" && chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, activeTab]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCampaignLoading) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev < loadingPhrases.length - 1 ? prev + 1 : prev));
      }, 1800);
    }
    return () => clearInterval(interval);
  }, [isCampaignLoading]);

  // Suggested Prompts
  const suggestedPrompts = [
    "How can you scale my brand using AI?",
    "What services does Swanaya Media offer?",
    "Tell me about Chikku Media's CGI & VFX.",
    "Are you open for brand consulting in Ernakulam?",
  ];

  // Call Chat API
  const handleSendChat = async (textToSend?: string) => {
    const text = textToSend || userInput;
    if (!text.trim() || isChatLoading) return;

    if (!textToSend) setUserInput("");

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setIsChatLoading(true);

    try {
      const chatHistory = [...chatMessages, userMsg].map((m) => ({
        sender: m.sender,
        content: m.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ messages: chatHistory }),
      });

      if (!res.ok) throw new Error("Server responded with error");
      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        content: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setChatMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error(err);
      setChatMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: "ai",
          content: "Sorry, I had trouble connecting to my server. Please make sure the backend dev server is fully active or check back in a moment!",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Call Campaign Generator API
  const handleGenerateCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim() || !prodDesc.trim() || isCampaignLoading) return;

    setIsCampaignLoading(true);
    setCampaignOutput(null);

    try {
      const res = await fetch("/api/campaign", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productName: prodName,
          productDescription: prodDesc,
          platform,
          tone,
        }),
      });

      if (!res.ok) throw new Error("Campaign server error");
      const data = await res.json();
      setCampaignOutput(data.text);
    } catch (err) {
      console.error(err);
      setCampaignOutput("### ❌ Generation Failed\n\nCould not compile your marketing campaign copy. Please check your network connection or configure the environment variables properly.");
    } finally {
      setIsCampaignLoading(false);
    }
  };

  return (
    <section id="playground" className="py-24 px-6 relative bg-gradient-to-b from-[#04060b] via-[#050815] to-[#030712] overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/[0.03] rounded-full blur-[160px] pointer-events-none animate-pulse" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-mono text-xs text-blue-400 font-semibold tracking-widest uppercase mb-2">
            04 / Interactive Experience
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            The AI Research & Marketing Lab
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mt-4 mx-auto" />
          <p className="text-gray-400 text-sm sm:text-base font-light max-w-2xl mx-auto mt-4">
            Test Aadithyan's custom-engineered AI models live. Interact with his digital brand clone or draft high-impact ad campaigns using cinematic agency prompts.
          </p>
        </div>

        {/* Console Hub Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Playground Controller (3 columns) */}
          <div className="lg:col-span-3 space-y-6">
            <div className="p-5 rounded-2xl border border-gray-800/80 bg-gray-950/80 backdrop-blur-sm space-y-4">
              <h3 className="font-display font-bold text-sm text-white uppercase tracking-wider flex items-center gap-2">
                <Cpu className="w-4 h-4 text-blue-400" />
                Select Console
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Toggle between the interactive AI clone or the custom campaign architect tools.
              </p>

              {/* Console buttons */}
              <div className="flex flex-col gap-2 pt-2">
                <button
                  id="tab-chat"
                  onClick={() => setActiveTab("chat")}
                  className={`w-full p-3.5 rounded-xl border text-sm font-semibold transition-all duration-300 flex items-center gap-3 cursor-pointer ${
                    activeTab === "chat"
                      ? "bg-gradient-to-r from-blue-950/40 to-indigo-950/40 border-blue-500/50 text-blue-400 shadow-md"
                      : "bg-[#050814] border-gray-800/80 text-gray-400 hover:text-white hover:border-gray-700"
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  Ask AI Aadithyan
                </button>
                <button
                  id="tab-campaign"
                  onClick={() => setActiveTab("campaign")}
                  className={`w-full p-3.5 rounded-xl border text-sm font-semibold transition-all duration-300 flex items-center gap-3 cursor-pointer ${
                    activeTab === "campaign"
                      ? "bg-gradient-to-r from-blue-950/40 to-indigo-950/40 border-indigo-500/50 text-indigo-400 shadow-md"
                      : "bg-[#050814] border-gray-800/80 text-gray-400 hover:text-white hover:border-gray-700"
                  }`}
                >
                  <Megaphone className="w-4 h-4" />
                  Campaign Copywriter
                </button>
              </div>
            </div>

            {/* AI Lab telemetry specifications */}
            <div className="p-5 rounded-2xl border border-gray-800/80 bg-gray-950/80 backdrop-blur-sm space-y-3.5">
              <h4 className="font-mono text-[10px] uppercase tracking-widest text-gray-500 flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                Model Specifications
              </h4>
              <div className="space-y-2 font-mono text-[11px] text-gray-400">
                <div className="flex justify-between border-b border-gray-900 pb-1.5">
                  <span>Engine:</span>
                  <span className="text-white">Gemini 3.5 Flash</span>
                </div>
                <div className="flex justify-between border-b border-gray-900 pb-1.5">
                  <span>Inference:</span>
                  <span className="text-blue-400 font-semibold uppercase">Server-Side</span>
                </div>
                <div className="flex justify-between border-b border-gray-900 pb-1.5">
                  <span>Temperature:</span>
                  <span className="text-indigo-300">0.75 / 0.80</span>
                </div>
                <div className="flex justify-between">
                  <span>Context limit:</span>
                  <span className="text-gray-500">Swanaya Spec 1.0</span>
                </div>
              </div>
              <div className="pt-2 flex items-start gap-1.5 text-[10px] text-gray-500 leading-normal">
                <Info className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                <span>Responses are simulated from verified professional bio datasets.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Console Interface (9 columns) */}
          <div className="lg:col-span-9 h-[550px] flex">
            <AnimatePresence mode="wait">
              {activeTab === "chat" ? (
                /* CHAT INTERFACE */
                <motion.div
                  key="chat-console"
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.3 }}
                  className="w-full rounded-2xl border border-gray-800/80 bg-gradient-to-b from-[#090d19] to-[#04060c] shadow-2xl overflow-hidden flex flex-col justify-between"
                >
                  {/* Console Header */}
                  <div className="px-6 py-4 border-b border-gray-800/60 bg-[#060a15]/80 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                      <h4 className="font-display font-bold text-sm text-white">
                        Digital Twin Node #1: AI Aadithyan
                      </h4>
                    </div>
                    <span className="font-mono text-[10px] text-gray-500">Ernakulam Server</span>
                  </div>

                  {/* Messages Stream */}
                  <div className="flex-1 p-6 overflow-y-auto space-y-4 max-h-[380px] custom-scrollbar">
                    {chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-2xl px-5 py-3.5 text-sm leading-relaxed ${
                            msg.sender === "user"
                              ? "bg-blue-600 text-white rounded-br-none shadow-lg shadow-blue-500/10"
                              : "bg-[#0b1022] border border-gray-800 text-gray-200 rounded-bl-none"
                          }`}
                        >
                          <p className="whitespace-pre-wrap font-light">{msg.content}</p>
                        </div>
                        <span className="text-[10px] font-mono text-gray-500 mt-1.5 px-1">{msg.timestamp}</span>
                      </div>
                    ))}
                    {isChatLoading && (
                      <div className="flex flex-col items-start">
                        <div className="bg-[#0b1022] border border-gray-800 rounded-2xl rounded-bl-none px-5 py-3.5 text-sm text-gray-400 flex items-center gap-2">
                          <RefreshCw className="w-4 h-4 animate-spin text-blue-400" />
                          <span>AI Aadithyan is processing prompt metrics...</span>
                        </div>
                      </div>
                    )}
                    <div ref={chatBottomRef} />
                  </div>

                  {/* Suggested Quick Prompts & Input Area */}
                  <div className="p-4 border-t border-gray-800/60 bg-[#050814]/80 space-y-3.5">
                    {/* Suggestion Badges */}
                    <div className="flex flex-wrap gap-2">
                      {suggestedPrompts.map((p, idx) => (
                        <button
                          key={idx}
                          id={`suggested-prompt-${idx}`}
                          onClick={() => handleSendChat(p)}
                          disabled={isChatLoading}
                          className="px-3 py-1.5 bg-gray-950/80 hover:bg-gray-900 hover:border-blue-500/30 border border-gray-800/80 rounded-lg text-xs font-medium text-gray-400 hover:text-white transition-all cursor-pointer disabled:opacity-50"
                        >
                          {p}
                        </button>
                      ))}
                    </div>

                    {/* Chat input box */}
                    <div className="flex gap-2">
                      <input
                        id="chat-input"
                        type="text"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleSendChat();
                        }}
                        placeholder="Ask me anything about Swanaya Media, marketing or AI..."
                        disabled={isChatLoading}
                        className="flex-1 px-4 py-3 bg-gray-950/80 border border-gray-800 focus:border-blue-500/60 focus:ring-1 focus:ring-blue-500/20 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none transition-all disabled:opacity-60"
                      />
                      <button
                        id="chat-send"
                        onClick={() => handleSendChat()}
                        disabled={!userInput.trim() || isChatLoading}
                        className="p-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                /* CAMPAIGN INTERFACE */
                <motion.div
                  key="campaign-console"
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.3 }}
                  className="w-full rounded-2xl border border-gray-800/80 bg-gradient-to-b from-[#090d19] to-[#04060c] shadow-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 h-full overflow-hidden">
                    {/* Left Panel: Generator Form */}
                    <div className="p-6 border-r border-gray-800/60 overflow-y-auto max-h-[550px] space-y-5 bg-[#050814]/40">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-indigo-400" />
                        <h4 className="font-display font-extrabold text-sm text-white uppercase tracking-wider">
                          Campaign Brief Inputs
                        </h4>
                      </div>

                      <form onSubmit={handleGenerateCampaign} className="space-y-4">
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 font-bold">
                            Product / Service Name
                          </label>
                          <input
                            id="campaign-name"
                            type="text"
                            required
                            placeholder="e.g. Munnar Whispering Woods Resort"
                            value={prodName}
                            onChange={(e) => setProdName(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-950 border border-gray-800 focus:border-indigo-500 focus:outline-none rounded-xl text-sm text-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 font-bold">
                            Key Selling Point / Description
                          </label>
                          <textarea
                            id="campaign-desc"
                            required
                            rows={3}
                            placeholder="e.g. A luxury mist-covered cottage retreat in Munnar featuring automated smart rooms and a high-end infinity pool overlooking valleys."
                            value={prodDesc}
                            onChange={(e) => setProdDesc(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-950 border border-gray-800 focus:border-indigo-500 focus:outline-none rounded-xl text-sm text-white placeholder-gray-500 resize-none"
                          />
                        </div>

                        {/* Dropdown 1: Platform */}
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 font-bold">
                            Creative Deliverable Type
                          </label>
                          <select
                            id="campaign-platform"
                            value={platform}
                            onChange={(e) => setPlatform(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-950 border border-gray-800 focus:border-indigo-500 focus:outline-none rounded-xl text-sm text-white"
                          >
                            <option>Meta Ads Copy</option>
                            <option>Instagram Reel Script</option>
                            <option>Cinematic CGI Video Concept</option>
                            <option>SEO Copywriting & Blog Blueprint</option>
                            <option>Brand Launch Email Sequence</option>
                          </select>
                        </div>

                        {/* Dropdown 2: Tone */}
                        <div>
                          <label className="block text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-1.5 font-bold">
                            Creative Brand Tone
                          </label>
                          <select
                            id="campaign-tone"
                            value={tone}
                            onChange={(e) => setTone(e.target.value)}
                            className="w-full px-4 py-3 bg-gray-950 border border-gray-800 focus:border-indigo-500 focus:outline-none rounded-xl text-sm text-white"
                          >
                            <option>Cinematic & Bold</option>
                            <option>Tech-Forward & Futuristic</option>
                            <option>Persuasive & Premium</option>
                            <option>Warm & Story-driven</option>
                          </select>
                        </div>

                        <button
                          id="campaign-submit"
                          type="submit"
                          disabled={isCampaignLoading || !prodName.trim() || !prodDesc.trim()}
                          className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-50 text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/10 cursor-pointer transition-all active:scale-[0.98]"
                        >
                          <Brain className="w-4 h-4" />
                          Generate Ad Blueprint
                        </button>
                      </form>
                    </div>

                    {/* Right Panel: Live Output Terminal */}
                    <div className="p-6 overflow-y-auto max-h-[550px] bg-gray-950/40 flex flex-col justify-between relative">
                      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-purple-500" />

                      {isCampaignLoading ? (
                        /* Campaign loading state */
                        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4 py-16">
                          <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin" />
                          <div className="space-y-1.5">
                            <p className="text-sm font-semibold text-white">Running Prompt Pipeline...</p>
                            <p className="text-xs font-mono text-gray-400">{loadingPhrases[loadingStep]}</p>
                          </div>
                        </div>
                      ) : campaignOutput ? (
                        /* Campaign generated output */
                        <div className="flex-1 space-y-4">
                          <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-2">
                            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-semibold uppercase">
                              Compiled Successful
                            </span>
                            <button
                              onClick={() => {
                                setProdName("");
                                setProdDesc("");
                                setCampaignOutput(null);
                              }}
                              className="text-xs text-gray-500 hover:text-white flex items-center gap-1 cursor-pointer font-mono"
                            >
                              Reset
                            </button>
                          </div>

                          <div className="text-sm text-gray-300 font-light leading-relaxed whitespace-pre-wrap font-sans space-y-3 prose prose-invert">
                            {campaignOutput.split("\n").map((line, idx) => {
                              if (line.startsWith("##")) {
                                return (
                                  <h4 key={idx} className="font-display font-bold text-sm text-white uppercase tracking-wider mt-5 border-b border-gray-900 pb-1.5">
                                    {line.replace("##", "").trim()}
                                  </h4>
                                );
                              } else if (line.startsWith("#")) {
                                return (
                                  <h3 key={idx} className="font-display font-extrabold text-base text-indigo-400 uppercase tracking-widest mt-6">
                                    {line.replace("#", "").trim()}
                                  </h3>
                                );
                              }
                              return <p key={idx}>{line}</p>;
                            })}
                          </div>
                        </div>
                      ) : (
                        /* Idle Placeholder State */
                        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-3.5 py-16 text-gray-500 font-light">
                          <Terminal className="w-10 h-10 text-gray-700 animate-pulse" />
                          <div className="space-y-1">
                            <p className="text-sm font-semibold text-gray-400">Copywriting Node Idle</p>
                            <p className="text-xs max-w-xs leading-normal">
                              Provide details on the left and click generate to invoke Aadithyan's custom ad copywriting system.
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
