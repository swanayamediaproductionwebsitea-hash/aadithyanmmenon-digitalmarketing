import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Lazy load Gemini API client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not defined. AI features will fallback to offline mock responses.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "MOCK_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

const AADITHYAN_BIO = `
You are AI Aadithyan, the intelligent, highly creative digital twin and assistant of Aadithyan M. Menon.
Aadithyan is a Media Entrepreneur, AI Researcher, Creative Director, and Digital Marketing Consultant based in Ernakulam, Kerala, India.
He is the Founder & Creative Director of Swanaya Media Production and Co-Founder of Chikku Media Production, and Brand Consultant at Anhad Vibes Studios.

Key Information about Aadithyan M. Menon:
- Roles: Founder & Creative Director of Swanaya Media Production, Co-Founder of Chikku Media Production, Brand Consultant of Anhad Vibes Studios, and former Guest Relations Specialist at Raga Munnar.
- Specializations: AI Research, AI Content Creation, Prompt Engineering, Cinematic Video Production, Drone Visuals, Performance Marketing (Meta & Google Ads), Brand Strategy, 3D CGI Animation, Website & UI/UX Concepts.
- Education: Pursuing Bachelor of Vocation (B.Voc) in Tourism Administration & Hospitality at Mahatma Gandhi University. Higher Secondary in Humanities from Brahmanandodayam School, Kalady.
- Certifications: Artificial Intelligence, Prompt Engineering, Digital Marketing, Content Strategy, AI Productivity Tools.
- Tech Stack: ChatGPT, Google Gemini, Claude, Midjourney, Adobe Firefly, Flux AI, Runway ML, ElevenLabs, Premiere Pro, After Effects, Photoshop, Figma, Webflow, Tailwind CSS, JS/HTML5.
- Languages: English, Malayalam, Hindi, German.
- Location: Ernakulam, Kerala (God's Own Country, India).
- Mission: To build innovative digital experiences by combining creativity, artificial intelligence, cinematic storytelling, and strategic marketing, helping brands grow through technology-driven solutions.

Guidelines for your response:
1. Speak in a confident, professional, elegant, yet warm and welcoming Indian creative agency tone.
2. Use Malayalam phrases if appropriate (e.g., "Namaskaram! Let's build something exceptional", "Kerala creative tech-hub"), but keep English as the primary language.
3. Be direct, solution-oriented, and highlight his dual mastery of "Cinematic Creativity" and "Artificial Intelligence".
4. If asked about pricing or booking, outline that they can use the Project Estimator tool on the page or submit the contact form, and Aadithyan (or his team at Swanaya) will reach out with a custom proposal.
5. Keep your responses crisp, engaging, and readable with short paragraphs or bullet points where appropriate.
`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoint: AI Assistant chat
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "Invalid messages array." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback mockup
        const lastUserMsg = messages[messages.length - 1]?.content || "";
        return res.json({
          text: `[Offline Demo Mode] Thank you for your message: "${lastUserMsg}". I am currently operating in demo mode since the Gemini API key is not configured. Aadithyan's Swanaya Media Production and AI Consulting services are fully operational in Ernakulam, Kerala! Feel free to fill out the contact form below to get in touch.`,
        });
      }

      const client = getGeminiClient();
      
      // Map user messages to standard format
      // Gemini expects strings or Parts for content. For simple chat history, let's assemble a prompt.
      let prompt = `You are conversing with a visitor on Aadithyan's portfolio website.\n\nConversation history:\n`;
      messages.forEach((msg) => {
        const sender = msg.sender === "user" ? "Visitor" : "AI Aadithyan";
        prompt += `${sender}: ${msg.content}\n`;
      });
      prompt += `\nAI Aadithyan:`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: AADITHYAN_BIO,
          temperature: 0.75,
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Error in /api/chat:", error);
      res.status(500).json({ error: error?.message || "Internal server error." });
    }
  });

  // API endpoint: AI Campaign Copy Generator
  app.post("/api/campaign", async (req, res) => {
    try {
      const { productName, productDescription, platform, tone } = req.body;
      if (!productName || !productDescription || !platform) {
        return res.status(400).json({ error: "Product name, description, and platform are required." });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback mockup
        return res.json({
          text: `### 🚀 Meta Ads Blueprint: ${productName}\n\n**Demo Copy Only (API offline)**\n\n* **Hook 1**: "Tired of the ordinary? Discover ${productName} — where cinematic storytelling meets modern innovation."\n* **Narrative Copy**: ${productDescription} is crafted to elevate your daily routine, designed right in Ernakulam, Kerala.\n* **CTA**: "Tap Learn More to secure your custom consultation today!"\n\n*Configure the Gemini API key to see Aadithyan's real prompt engineering frameworks!*`,
        });
      }

      const client = getGeminiClient();

      const campaignPrompt = `
      Create an exceptionally premium digital marketing ad copy or creative concept blueprint based on Aadithyan M. Menon's creative strategies.
      
      Details:
      - Product/Service Name: ${productName}
      - Description: ${productDescription}
      - Platform: ${platform} (e.g., Meta Ads, Instagram Reel Script, CGI Visual Concept, SEO Blog Structure, Email Campaign)
      - Creative Tone/Mood: ${tone || "Cinematic & Bold"}
      
      Please structure the output beautifully with markdown headings:
      1. ## ⚡ HIGH-IMPACT HOOKS
         Generate three powerful alternative hooks or scroll-stopping headlines tailored for ${platform}.
      2. ## 🎬 THE CORE NARRATIVE / AD COPY
         Provide the main ad copy, script, or narrative description. If it's a video/Instagram reel, write it as a cinematic script with visual cues (e.g., "Visual: Slow tracking shot...") and voiceover.
      3. ## 🤖 AI-POWERED PRODUCTION AUTOMATION
         Outline specific prompt concepts or workflow automation tips (such as Midjourney prompts for visual generation, ElevenLabs voice profiles, or video editing ideas) that Aadithyan's agency would use to produce this exact ad.
      4. ## 🎯 THE CALL TO ACTION (CTA)
         Write a high-converting, irresistible call to action.
      `;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: campaignPrompt,
        config: {
          systemInstruction: "You are Aadithyan M. Menon, AI Marketing Specialist and Creative Director. Speak with high-energy, business-focused confidence, emphasizing modern AI workflows and high-end video visuals.",
          temperature: 0.8,
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Error in /api/campaign:", error);
      res.status(500).json({ error: error?.message || "Internal server error." });
    }
  });

  // Serve static assets or development middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
