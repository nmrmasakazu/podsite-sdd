# Quickstart Guide: Modern Podcast Website

**Purpose**: Step-by-step setup and development guide  
**Target**: Developers implementing the podcast website  
**Prerequisites**: Node.js 18+, npm/yarn, basic React/Next.js knowledge

## Quick Setup (5 minutes)

### 1. Initialize Project
```bash
# Create Next.js project with TypeScript
npx create-next-app@latest podcast-website --typescript --tailwind --eslint --app
cd podcast-website

# Install additional dependencies
npm install @headlessui/react @heroicons/react
npm install -D @types/node @playwright/test
```

### 2. Configure Next.js for Static Export
```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true, // Required for static export
  },
  assetPrefix: process.env.NODE_ENV === 'production' ? '/podcast-website' : '',
}

module.exports = nextConfig
```

### 3. Set Up Project Structure
```bash
# Create required directories
mkdir -p src/{components,data,lib,types}
mkdir -p src/components/{layout,episode,ui}
mkdir -p public/{images,audio}/episodes
mkdir -p tests/{components,pages,e2e}
```

### 4. Add TypeScript Definitions
```typescript
// src/types/index.ts
export interface Podcast {
  id: string;
  title: string;
  tagline: string;
  description: string;
  coverArt: { url: string; alt: string };
  category: string;
  // ... (see data-model.md for complete interface)
}

export interface Episode {
  id: string;
  episodeNumber: number;
  title: string;
  description: string;
  publishedAt: string;
  duration: { seconds: number; formatted: string };
  audio: { url: string; size: number; type: string };
  featured: boolean;
  // ... (see data-model.md for complete interface)
}
```

### 5. Create Sample Data
```json
// src/data/podcast.json
{
  "id": "tech-talk-podcast",
  "title": "Tech Talk",
  "tagline": "Conversations with Technology Leaders",
  "description": "Weekly conversations with entrepreneurs, engineers, and innovators shaping the future of technology.",
  "coverArt": {
    "url": "/images/podcast-cover.jpg",
    "alt": "Tech Talk Podcast Cover"
  },
  "category": "Technology"
}
```

```json
// src/data/episodes.json
[
  {
    "id": "001",
    "episodeNumber": 1,
    "title": "The Future of AI in Startups",
    "description": "Join us as we explore how artificial intelligence is revolutionizing startup innovation...",
    "publishedAt": "2024-01-15T00:00:00Z",
    "duration": { "seconds": 2340, "formatted": "39:00" },
    "audio": { "url": "/audio/episodes/001.mp3", "size": 37440000, "type": "audio/mpeg" },
    "featured": true,
    "topics": ["AI", "Startups", "Innovation"]
  }
]
```

## Development Workflow

### Daily Development
```bash
# Start development server
npm run dev

# Run tests
npm run test
npm run test:e2e

# Build for production
npm run build
npm run start

# Type checking
npm run type-check
```

### Adding New Episodes
1. Add audio file to `/public/audio/episodes/`
2. Add episode artwork to `/public/images/episodes/`
3. Update `/src/data/episodes.json` with new episode
4. Run build to validate data integrity

### Component Development Pattern
```typescript
// src/components/episode/EpisodeCard.tsx
import { Episode } from '@/types';

interface EpisodeCardProps {
  episode: Episode;
  variant?: 'featured' | 'grid' | 'list';
}

export function EpisodeCard({ episode, variant = 'grid' }: EpisodeCardProps) {
  return (
    <div className="episode-card">
      <img src={episode.artwork?.url} alt={episode.title} />
      <h3>{episode.title}</h3>
      <p>{episode.description}</p>
    </div>
  );
}
```

## Key Implementation Notes

### Static Data Loading
```typescript
// src/lib/data.ts
import episodesData from '@/data/episodes.json';
import podcastData from '@/data/podcast.json';

export function getAllEpisodes(): Episode[] {
  return episodesData.sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getFeaturedEpisode(): Episode {
  return episodesData.find(ep => ep.featured) || episodesData[0];
}
```

### Audio Player Implementation
```typescript
// src/components/episode/AudioPlayer.tsx
import { useState, useRef } from 'react';

export function AudioPlayer({ episode }: { episode: Episode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="audio-player">
      <audio ref={audioRef} src={episode.audio.url} />
      <button onClick={togglePlay}>
        {isPlaying ? 'Pause' : 'Play'}
      </button>
    </div>
  );
}
```

### Responsive Layout Example
```typescript
// src/components/layout/Layout.tsx
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 bg-white shadow">
        <nav className="container mx-auto px-4 py-4">
          {/* Mobile-first navigation */}
        </nav>
      </header>
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="bg-gray-900 text-white">
        {/* Footer content */}
      </footer>
    </div>
  );
}
```

## Testing Strategy

### Unit Tests
```typescript
// tests/components/EpisodeCard.test.tsx
import { render, screen } from '@testing-library/react';
import { EpisodeCard } from '@/components/episode/EpisodeCard';

const mockEpisode = {
  id: '001',
  title: 'Test Episode',
  description: 'Test description',
  // ... other required fields
};

test('renders episode title', () => {
  render(<EpisodeCard episode={mockEpisode} />);
  expect(screen.getByText('Test Episode')).toBeInTheDocument();
});
```

### E2E Tests
```typescript
// tests/e2e/homepage.spec.ts
import { test, expect } from '@playwright/test';

test('homepage displays featured episode', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('[data-testid="featured-episode"]')).toBeVisible();
  await expect(page.locator('h1')).toContainText('Featured Episode');
});
```

## Deployment

### Static Export
```bash
# Build static files
npm run build

# Files are output to 'out/' directory
# Upload 'out/' contents to any static hosting service
```

### Performance Optimization
- Images automatically optimized by Next.js
- Code splitting by page automatically handled
- CSS purging via Tailwind's production build
- Audio files should be manually optimized before adding

## Troubleshooting

### Common Issues
1. **Static export fails**: Check all imports are static
2. **Audio not loading**: Verify file paths and MIME types
3. **Images not displaying**: Ensure `unoptimized: true` in next.config.js
4. **Build errors**: Run TypeScript check with `npm run type-check`

### Performance Monitoring
```typescript
// pages/_app.tsx
export function reportWebVitals(metric) {
  console.log(metric); // Replace with analytics service
}
```

This quickstart provides everything needed to begin development while maintaining constitutional compliance for performance, accessibility, and static-first architecture.
