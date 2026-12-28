import { GITHUB_USER, INSTAGRAM_USER, LINKEDIN_URL, WHATSAPP_NUMBER } from "./content";

// Profile links shared by the Contact page and the footer; a null setting in content.ts drops its link
export const SOCIALS = [
  GITHUB_USER && { label: "GitHub", href: `https://github.com/${GITHUB_USER}` },
  LINKEDIN_URL && { label: "LinkedIn", href: LINKEDIN_URL },
  INSTAGRAM_USER && { label: "Instagram", href: `https://www.instagram.com/${INSTAGRAM_USER}/` },
  WHATSAPP_NUMBER && { label: "WhatsApp", href: `https://wa.me/${WHATSAPP_NUMBER}` },
].filter((s) => !!s);
