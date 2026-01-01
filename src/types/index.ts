// Type definitions for the Modern Podcast Website
// Based on the data model specification

export interface Podcast {
  id: string;                    // Unique identifier
  title: string;                 // Podcast name
  tagline: string;              // Brief catchphrase
  description: string;          // 200-400 word description
  coverArt: {
    url: string;                // 1400x1400px image path
    alt: string;                // Accessibility description
  };
  category: string;             // "Technology" | "Business" | "Education"
  language: string;             // "en-US"
  website: string;              // Canonical website URL
  contact: {
    email: string;
    social: {
      twitter?: string;
      linkedin?: string;
    };
  };
  subscription: {
    apple: string;              // Apple Podcasts URL
    spotify: string;            // Spotify URL
    google: string;             // Google Podcasts URL
    rss?: string;               // RSS feed URL (if applicable)
  };
  releaseSchedule: string;      // "Weekly on Tuesdays"
  createdAt: string;            // ISO date
  updatedAt: string;            // ISO date
}

export interface Episode {
  id: string;                   // Unique identifier (e.g., "001", "002")
  episodeNumber: number;        // Numeric episode number
  title: string;                // Episode title
  description: string;          // 150-300 word description
  summary: string;              // Short 1-2 sentence summary
  publishedAt: string;          // ISO date
  duration: {
    seconds: number;            // Total duration in seconds
    formatted: string;          // "MM:SS" format for display
  };
  audio: {
    url: string;                // Audio file path (MP3)
    size: number;               // File size in bytes
    type: string;               // MIME type "audio/mpeg"
  };
  artwork?: {
    url: string;                // Episode-specific artwork (optional)
    alt: string;
  };
  transcript?: {
    available: boolean;
    url?: string;               // Transcript file path
  };
  topics: string[];             // Array of topic tags
  guests?: Guest[];             // Featured guests (optional)
  featured: boolean;            // Whether featured on homepage
  seoKeywords: string[];        // SEO optimization keywords
  socialSharing: {
    title: string;              // Social media title
    description: string;        // Social media description
    image: string;              // Social sharing image
  };
}

export interface Host {
  id: string;                   // Unique identifier
  name: string;                 // Full name
  role: string;                 // "Host" | "Co-host" | "Producer"
  bio: string;                  // 100-200 word biography
  photo: {
    url: string;                // Professional headshot
    alt: string;
  };
  social: {
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
  expertise: string[];          // Areas of expertise
  active: boolean;              // Currently active host
  joinedAt: string;             // ISO date when joined
}

export interface Guest {
  id: string;                   // Unique identifier
  name: string;                 // Full name
  title?: string;               // Professional title
  company?: string;             // Company/organization
  bio: string;                  // Brief biography
  social: {
    twitter?: string;
    linkedin?: string;
    website?: string;
  };
  photo?: {
    url: string;
    alt: string;
  };
}

export interface FAQ {
  id: string;                   // Unique identifier
  question: string;             // The question
  answer: string;               // Detailed answer (supports Markdown)
  category: "General" | "Technical" | "Content";
  order: number;                // Display order within category
  tags: string[];               // Searchable tags
  updatedAt: string;            // Last update date
}

// Helper types for components
export type FAQCategory = FAQ['category'];
export type EpisodeVariant = 'featured' | 'grid' | 'list';
export type HostRole = Host['role'];

// Page props interfaces
export interface HomePageProps {
  podcast: Podcast;
  featuredEpisode: Episode;
  recentEpisodes: Episode[];    // Latest 3 episodes
  hosts: Host[];
}

export interface EpisodesPageProps {
  episodes: Episode[];
  podcast: Podcast;
  totalCount: number;
}

export interface EpisodePageProps {
  episode: Episode;
  podcast: Podcast;
  relatedEpisodes: Episode[];   // 3 similar episodes
  hosts: Host[];
}

export interface AboutPageProps {
  podcast: Podcast;
  hosts: Host[];
  stats: {
    totalEpisodes: number;
    totalDuration: string;      // "XX hours"
    startDate: string;
  };
}

export interface FAQPageProps {
  faqsByCategory: {
    [key in FAQCategory]: FAQ[];
  };
  podcast: Podcast;
}
