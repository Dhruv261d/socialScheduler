import { FacebookIcon, InstagramIcon, LinkedInIcon, XIcon } from "./PlatformIcons";
import type { Platform } from "../types";

export const PLATFORMS: Platform[] = [
  { id: "twitter", name: "Twitter / X", icon: XIcon, description: "Post tweets, threads, and media" },
  { id: "linkedin", name: "LinkedIn", icon: LinkedInIcon, description: "Publish to your profile and company pages" },
  { id: "facebook", name: "Facebook", icon: FacebookIcon, description: "Manage pages and profiles" },
  { id: "instagram", name: "Instagram", icon: InstagramIcon, description: "Share photos, reels, and stories" },
];
