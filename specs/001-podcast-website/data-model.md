# Data Model: Modern Podcast Website

**Branch**: `001-podcast-website` | **Date**: 2026-01-01  
**Purpose**: Define data structures and relationships for static podcast content

## Core Entities

### Podcast
Represents the overall podcast brand and metadata.

```typescript
interface Podcast {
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
```

### Episode
Represents individual podcast episodes with all metadata.

```typescript
interface Episode {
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
```

### Host
Represents podcast hosts with profile information.

```typescript
interface Host {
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
```

### Guest
Represents guest speakers on episodes.

```typescript
interface Guest {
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
```

### FAQ
Represents frequently asked questions with categorization.

```typescript
interface FAQ {
  id: string;                   // Unique identifier
  question: string;             // The question
  answer: string;               // Detailed answer (supports Markdown)
  category: "General" | "Technical" | "Content";
  order: number;                // Display order within category
  tags: string[];               // Searchable tags
  updatedAt: string;            // Last update date
}
```

## Data Relationships

### Primary Relationships
- **Podcast** → **Episodes**: One-to-Many (1 podcast has many episodes)
- **Podcast** → **Hosts**: Many-to-Many (multiple hosts per podcast)
- **Episode** → **Guests**: Many-to-Many (episodes can have multiple guests)

### Content Organization
- **Featured Episode**: Single episode marked with `featured: true`
- **Episode Ordering**: By `publishedAt` date (newest first)
- **FAQ Grouping**: By `category` then by `order`

## Static File Structure

### Episode Content
```
/src/data/
├── podcast.json          # Single podcast metadata
├── episodes.json         # Array of all episodes
├── hosts.json           # Array of host profiles
└── faq.json             # Array of FAQ items

/public/
├── images/
│   ├── podcast/         # Podcast cover art
│   ├── hosts/           # Host profile photos
│   └── episodes/        # Episode artwork
└── audio/
    └── episodes/        # Episode MP3 files
```

### Content Validation Rules

1. **Episode Numbers**: Must be sequential and unique
2. **Featured Episode**: Only one episode can have `featured: true`
3. **Audio Files**: Must exist in `/public/audio/episodes/`
4. **Image Files**: Must exist in `/public/images/`
5. **Dates**: Must be valid ISO 8601 format
6. **Duration**: Must match actual audio file duration
7. **URLs**: Must be valid absolute or relative paths

### Build-time Validation

The data model includes TypeScript interfaces that enable:
- Compile-time type checking
- Runtime validation during build
- IDE autocomplete and error detection
- Automated testing of data integrity

## Migration Strategy

For future enhancements:
1. **Search**: Add search index generation from episode content
2. **Analytics**: Add view tracking fields (while maintaining static nature)
3. **Internationalization**: Add locale fields to content structures
4. **Series**: Add series/season grouping for episodes
