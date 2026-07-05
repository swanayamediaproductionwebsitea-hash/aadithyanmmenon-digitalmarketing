export interface Role {
  title: string;
  company: string;
  period: string;
  description: string[];
  skills: string[];
  bgImage?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  content: string;
  timestamp: string;
}

export interface CampaignResult {
  productName: string;
  platform: string;
  tone: string;
  text: string;
}
