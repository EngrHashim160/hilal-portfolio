import { clientProjects } from "./clientProjects";

export type ShowcaseProject = {
  slug: string;
  title: string;
  category: string;
  description: string;
  image?: string;
  imageAlt?: string;
  tools?: string[];
  flow?: string[];
  artwork?: "workflow" | "cover" | "diagram";
};

export const featuredProjects: ShowcaseProject[] = [
  ...clientProjects,
  {
    slug: "make-ppd-subscription",
    title: "Subscription records that stay in sync",
    category: "Subscription operations",
    description: "A Make.com scenario routes subscription changes and keeps customer records aligned across Airtable, AWeber, and SuiteDash.",
    image: "/work/make-ppd-subscription.png",
    imageAlt: "Make.com scenario diagram showing the branches in the subscription workflow",
    tools: ["Make.com", "Airtable", "AWeber", "SuiteDash"],
    artwork: "diagram",
  },
  {
    slug: "crm-lead-engagement-automation",
    title: "Lead follow-up, routed from Close CRM",
    category: "Sales automation",
    description: "When a lead arrives, this workflow reads their contact history, drafts a reply, and chooses email or SMS in Close.",
    image: "/work/crm-lead-processing.jpeg",
    imageAlt: "The n8n editor showing a Close CRM workflow that branches into email and SMS",
    tools: ["n8n", "Close CRM", "OpenAI"],
    artwork: "workflow",
  },
  {
    slug: "intake-voice-agent",
    title: "A voice agent for patient intake",
    category: "Voice AI",
    description: "A real-time phone agent collects intake information before appointments and takes routine intake calls off the front desk.",
    image: "/work/cover-intake-voice-agent.svg",
    imageAlt: "Intake Voice Agent project cover with the LiveKit, Deepgram, and Cloud Run stack",
    tools: ["LiveKit", "Deepgram", "Cloud Run"],
    artwork: "cover",
  },
  {
    slug: "whatsapp-receipt-processing",
    title: "From WhatsApp photo to receipt record",
    category: "Finance operations",
    description: "Staff send a receipt photo on WhatsApp. The workflow reads the details, saves the image to Drive, and logs the expense in Sheets.",
    image: "/work/whatsapp-receipt-processing.jpeg",
    imageAlt: "n8n editor showing the WhatsApp receipt workflow and its Google Drive and Sheets branches",
    tools: ["n8n", "WhatsApp", "Google Sheets"],
    artwork: "workflow",
  },
];

export const shareImage = "/images/portfolio-social.png";
