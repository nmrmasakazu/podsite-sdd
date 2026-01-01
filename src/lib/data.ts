// Data loading utilities for the podcast website
import { Podcast, Episode, Host, FAQ, FAQCategory } from '@/types';

// Import static data files
import podcastData from '@/data/podcast.json';
import episodesData from '@/data/episodes.json';
import hostsData from '@/data/hosts.json';
import faqData from '@/data/faq.json';

/**
 * Get podcast metadata
 */
export function getPodcast(): Podcast {
  return podcastData as Podcast;
}

/**
 * Get all episodes sorted by publication date (newest first)
 */
export function getAllEpisodes(): Episode[] {
  return (episodesData as Episode[]).sort((a, b) => 
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

/**
 * Get a specific episode by ID
 */
export function getEpisodeById(id: string): Episode | null {
  const episode = (episodesData as Episode[]).find(ep => ep.id === id);
  return episode || null;
}

/**
 * Get the featured episode
 */
export function getFeaturedEpisode(): Episode {
  const featured = (episodesData as Episode[]).find(ep => ep.featured);
  if (!featured) {
    // Fallback to the most recent episode if no episode is marked as featured
    return getAllEpisodes()[0];
  }
  return featured;
}

/**
 * Get recent episodes (excludes featured episode)
 */
export function getRecentEpisodes(count: number = 3): Episode[] {
  const featuredEpisode = getFeaturedEpisode();
  return getAllEpisodes()
    .filter(ep => ep.id !== featuredEpisode.id)
    .slice(0, count);
}

/**
 * Get episodes by topic
 */
export function getEpisodesByTopic(topic: string): Episode[] {
  return getAllEpisodes().filter(episode => 
    episode.topics.some(t => t.toLowerCase().includes(topic.toLowerCase()))
  );
}

/**
 * Get related episodes based on similar topics
 */
export function getRelatedEpisodes(episode: Episode, count: number = 3): Episode[] {
  const allEpisodes = getAllEpisodes();
  
  // Score episodes based on topic overlap
  const scoredEpisodes = allEpisodes
    .filter(ep => ep.id !== episode.id)
    .map(ep => {
      const sharedTopics = ep.topics.filter(topic => 
        episode.topics.includes(topic)
      );
      return {
        episode: ep,
        score: sharedTopics.length
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, count);
  
  return scoredEpisodes.map(scored => scored.episode);
}

/**
 * Search episodes by title or description
 */
export function searchEpisodes(query: string): Episode[] {
  const searchTerm = query.toLowerCase();
  return getAllEpisodes().filter(episode => 
    episode.title.toLowerCase().includes(searchTerm) ||
    episode.description.toLowerCase().includes(searchTerm) ||
    episode.summary.toLowerCase().includes(searchTerm) ||
    episode.topics.some(topic => topic.toLowerCase().includes(searchTerm))
  );
}

/**
 * Get all podcast hosts
 */
export function getHosts(): Host[] {
  return hostsData as Host[];
}

/**
 * Get active hosts only
 */
export function getActiveHosts(): Host[] {
  return (hostsData as Host[]).filter(host => host.active);
}

/**
 * Get a specific host by ID
 */
export function getHostById(id: string): Host | null {
  const host = (hostsData as Host[]).find(h => h.id === id);
  return host || null;
}

/**
 * Get all FAQ items
 */
export function getAllFAQs(): FAQ[] {
  return faqData as FAQ[];
}

/**
 * Get FAQs grouped by category
 */
export function getFAQsByCategory(): { [key in FAQCategory]: FAQ[] } {
  const faqs = getAllFAQs();
  const grouped: { [key in FAQCategory]: FAQ[] } = {
    General: [],
    Technical: [],
    Content: []
  };
  
  faqs.forEach(faq => {
    grouped[faq.category].push(faq);
  });
  
  // Sort each category by order
  Object.keys(grouped).forEach(category => {
    grouped[category as FAQCategory].sort((a, b) => a.order - b.order);
  });
  
  return grouped;
}

/**
 * Get FAQs for a specific category
 */
export function getFAQsForCategory(category: FAQCategory): FAQ[] {
  return getAllFAQs()
    .filter(faq => faq.category === category)
    .sort((a, b) => a.order - b.order);
}

/**
 * Generate podcast statistics
 */
export function getPodcastStats() {
  const episodes = getAllEpisodes();
  const totalDuration = episodes.reduce((sum, ep) => sum + ep.duration.seconds, 0);
  const totalHours = Math.round(totalDuration / 3600);
  const podcast = getPodcast();
  
  return {
    totalEpisodes: episodes.length,
    totalDuration: `${totalHours} hours`,
    startDate: new Date(podcast.createdAt).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long'
    })
  };
}

/**
 * Get all unique topics from episodes
 */
export function getAllTopics(): string[] {
  const topics = new Set<string>();
  getAllEpisodes().forEach(episode => {
    episode.topics.forEach(topic => topics.add(topic));
  });
  return Array.from(topics).sort();
}

/**
 * Get static paths for episode pages (for Next.js getStaticPaths)
 */
export function getEpisodeStaticPaths() {
  return getAllEpisodes().map(episode => ({
    params: { id: episode.id }
  }));
}

/**
 * Format date for display
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

/**
 * Format duration for display
 */
export function formatDuration(duration: { seconds: number; formatted: string }): string {
  return duration.formatted;
}
