import type { ElementType } from "react";

export interface Platform {
  id: string;
  name: string;
  icon: ElementType;
  description: string;
}

export interface Account {
  _id: string;
  platform: string;
  handle: string;
  status: "connected" | "disconnected";
  avatarUrl?: string;
}

export interface Post {
  _id: string;
  content: string;
  platforms: string[];
  scheduledFor: string;
  status: "draft" | "scheduled" | "published" | "failed";
  mediaUrl?: string;
  mediaType?: "image" | "video";
  createdAt: string;
  updatedAt: string;
}

export interface Generation {
  _id: string;
  prompt: string;
  content: string;
  tone: string;
  mediaUrl?: string;
  mediaType?: "image" | "video";
  createdAt: string;
  updatedAt: string;
}

export interface Activity {
  _id: string;
  actionType: string;
  description: string;
  createdAt: string;
}
