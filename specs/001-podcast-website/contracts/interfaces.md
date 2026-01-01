# API Contracts: Modern Podcast Website

**Purpose**: Define data interfaces and component contracts for static podcast website  
**Date**: 2026-01-01  
**Note**: These are TypeScript interfaces, not HTTP APIs (static site)

## Component Interfaces

### Page Contracts

```typescript
// Homepage Contract
interface HomePageProps {
  podcast: Podcast;
  featuredEpisode: Episode;
  recentEpisodes: Episode[];    // Latest 3 episodes
  hosts: Host[];
}

// Episodes Page Contract  
interface EpisodesPageProps {
  episodes: Episode[];
  podcast: Podcast;
  totalCount: number;
}

// Individual Episode Page Contract
interface EpisodePageProps {
  episode: Episode;
  podcast: Podcast;
  relatedEpisodes: Episode[];   // 3 similar episodes
  hosts: Host[];
}

// About Page Contract
interface AboutPageProps {
  podcast: Podcast;
  hosts: Host[];
  stats: {
    totalEpisodes: number;
    totalDuration: string;      // "XX hours"
    startDate: string;
  };
}

// FAQ Page Contract
interface FAQPageProps {
  faqsByCategory: {
    [key in FAQCategory]: FAQ[];
  };
  podcast: Podcast;
}
```

### Component Contracts

```typescript
// Audio Player Component
interface AudioPlayerProps {
  episode: Episode;
  autoplay?: boolean;
  showPlaylist?: boolean;
  className?: string;
}

interface AudioPlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isLoading: boolean;
  error?: string;
}

// Episode Card Component
interface EpisodeCardProps {
  episode: Episode;
  variant: 'featured' | 'grid' | 'list';
  showDescription?: boolean;
  showAudio?: boolean;
  onClick?: (episode: Episode) => void;
}

// Navigation Component
interface NavigationProps {
  currentPath: string;
  podcast: Podcast;
  mobile?: boolean;
}

// SEO Component
interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
  episode?: Episode;
  podcast: Podcast;
}
```

## Data Access Patterns

### Static Data Loading

```typescript
// Build-time data loading pattern
interface StaticDataLoader {
  getPodcast(): Promise<Podcast>;
  getAllEpisodes(): Promise<Episode[]>;
  getEpisodeById(id: string): Promise<Episode | null>;
  getFeaturedEpisode(): Promise<Episode>;
  getHosts(): Promise<Host[]>;
  getFAQs(): Promise<FAQ[]>;
  getStaticPaths(): Promise<string[]>;
}

// Next.js Static Generation Contracts
interface EpisodeStaticProps {
  episode: Episode;
  relatedEpisodes: Episode[];
  podcast: Podcast;
  hosts: Host[];
}

interface EpisodeStaticPaths {
  paths: { params: { id: string } }[];
  fallback: false;
}
```

### Utility Contracts

```typescript
// Search/Filter Utilities
interface SearchFilters {
  query?: string;
  topics?: string[];
  dateRange?: {
    start: string;
    end: string;
  };
  duration?: {
    min: number;
    max: number;
  };
}

interface SearchResult {
  episodes: Episode[];
  totalCount: number;
  facets: {
    topics: { name: string; count: number }[];
    hosts: { name: string; count: number }[];
  };
}

// Audio Utilities
interface AudioControls {
  play(): Promise<void>;
  pause(): void;
  seekTo(seconds: number): void;
  setVolume(volume: number): void;
  setPlaybackRate(rate: number): void;
}

// Analytics (Static-compatible)
interface StaticAnalytics {
  trackPageView(page: string): void;
  trackEpisodePlay(episodeId: string): void;
  trackDownload(episodeId: string): void;
  // Note: Implementation would use client-side analytics only
}
```

## Error Handling Contracts

```typescript
// Error States
interface EpisodeError {
  type: 'NOT_FOUND' | 'AUDIO_LOAD_ERROR' | 'NETWORK_ERROR';
  message: string;
  episodeId?: string;
}

interface AudioError {
  type: 'LOAD_ERROR' | 'DECODE_ERROR' | 'NETWORK_ERROR';
  message: string;
  code?: number;
}

// Error Boundary Props
interface ErrorBoundaryProps {
  fallback: React.ComponentType<{ error: Error }>;
  children: React.ReactNode;
}
```

## Configuration Contracts

```typescript
// Site Configuration
interface SiteConfig {
  baseUrl: string;
  title: string;
  description: string;
  language: string;
  timezone: string;
  social: {
    twitter: string;
    facebook?: string;
  };
  analytics?: {
    googleId?: string;
    plausibleDomain?: string;
  };
  performance: {
    imageSizes: number[];
    audioPreload: 'none' | 'metadata' | 'auto';
  };
}

// Build Configuration
interface BuildConfig {
  staticExport: true;
  compression: boolean;
  imageOptimization: boolean;
  bundleAnalysis: boolean;
  generateSitemap: boolean;
  generateRSS: boolean;
}
```

## Validation Contracts

```typescript
// Content Validation
interface ContentValidator {
  validateEpisode(episode: Episode): ValidationResult;
  validatePodcast(podcast: Podcast): ValidationResult;
  validateHost(host: Host): ValidationResult;
  validateFAQ(faq: FAQ): ValidationResult;
}

interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
}

interface ValidationError {
  field: string;
  message: string;
  value?: any;
}
```

## Performance Contracts

```typescript
// Performance Monitoring
interface PerformanceMetrics {
  firstContentfulPaint: number;
  largestContentfulPaint: number;
  firstInputDelay: number;
  cumulativeLayoutShift: number;
  timeToInteractive: number;
}

// Lazy Loading Contract
interface LazyComponentProps {
  placeholder?: React.ComponentType;
  threshold?: number;
  rootMargin?: string;
  children: React.ReactNode;
}
```

These contracts ensure:
1. **Type Safety**: All data flows are typed and validated
2. **Component Reusability**: Clear interface boundaries
3. **Testing**: Mockable interfaces for unit tests
4. **Documentation**: Self-documenting code structure
5. **Maintenance**: Easy to modify and extend