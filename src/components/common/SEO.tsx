import Head from 'next/head';
import { Episode, Podcast } from '@/types';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
  episode?: Episode;
  podcast?: Podcast;
  url?: string;
  structured?: {
    type: string;
    name: string;
    description: string;
    url: string;
  };
}

export default function SEO({
  title,
  description,
  image,
  type = 'website',
  episode,
  podcast,
  url,
  structured
}: SEOProps) {
  // Generate title based on context
  const pageTitle = title 
    ? podcast?.title ? `${title} | ${podcast.title}` : title
    : episode
    ? podcast?.title ? `${episode.title} | ${podcast.title}` : episode.title
    : podcast?.title || 'TechTalk Pro';

  // Generate description based on context
  const pageDescription = description 
    || (episode ? episode.summary || episode.description.substring(0, 160) + '...' : podcast?.description || 'Professional insights on technology');

  // Generate image based on context
  const pageImage = image 
    || (episode?.artwork?.url) 
    || podcast?.coverArt.url
    || '/images/og-image.jpg';

  // Generate URL (for canonical and social sharing)
  const pageUrl = url || podcast?.website || 'https://techtalkpro.com';

  // Generate structured data for episodes
  const getStructuredData = () => {
    if (episode && podcast) {
      return {
        "@context": "https://schema.org",
        "@type": "PodcastEpisode",
        "name": episode.title,
        "description": episode.description,
        "url": `${podcast.website}/episodes/${episode.id}`,
        "datePublished": episode.publishedAt,
        "duration": `PT${episode.duration.seconds}S`,
        "associatedMedia": {
          "@type": "MediaObject",
          "contentUrl": episode.audio.url,
          "contentSize": episode.audio.size,
          "encodingFormat": episode.audio.type,
          "duration": `PT${episode.duration.seconds}S`
        },
        "partOfSeries": {
          "@type": "PodcastSeries",
          "name": podcast.title,
          "description": podcast.description,
          "url": podcast.website,
          "image": podcast.coverArt.url
        },
        "image": pageImage,
        "keywords": episode.topics.join(', ')
      };
    } else if (podcast) {
      return {
        "@context": "https://schema.org",
        "@type": "PodcastSeries",
        "name": podcast.title,
        "description": podcast.description,
        "url": podcast.website,
        "image": podcast.coverArt.url,
        "author": {
          "@type": "Organization",
          "name": podcast.title,
          "email": podcast.contact.email,
          "sameAs": [
            podcast.contact.social.twitter ? `https://twitter.com/${podcast.contact.social.twitter.replace('@', '')}` : null,
            podcast.contact.social.linkedin ? `https://linkedin.com/company/${podcast.contact.social.linkedin}` : null
          ].filter(Boolean)
        },
        "publisher": {
          "@type": "Organization",
          "name": podcast.title
        },
        "potentialAction": {
          "@type": "ListenAction",
          "target": [
            podcast.subscription.apple,
            podcast.subscription.spotify,
            podcast.subscription.google
          ].filter(Boolean)
        }
      };
    } else {
      // Return minimal structured data when podcast is not available
      return structured || {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "TechTalk Pro",
        "description": "Professional insights on technology"
      };
    }
  };

  return (
    <Head>
      {/* Basic Meta Tags */}
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={pageUrl} />
      
      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={pageImage} />
      <meta property="og:image:alt" content={episode?.artwork?.alt || podcast.coverArt.alt} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:site_name" content={podcast.title} />
      <meta property="og:locale" content={podcast.language} />
      
      {/* Episode-specific Open Graph tags */}
      {episode && (
        <>
          <meta property="og:audio" content={episode.audio.url} />
          <meta property="og:audio:type" content={episode.audio.type} />
          <meta property="article:published_time" content={episode.publishedAt} />
          <meta property="article:author" content={podcast.title} />
          <meta property="article:section" content={episode.topics[0]} />
          {episode.topics.map((topic) => (
            <meta key={topic} property="article:tag" content={topic} />
          ))}
        </>
      )}
      
      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content={episode ? "player" : "summary_large_image"} />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={pageImage} />
      <meta name="twitter:image:alt" content={episode?.artwork?.alt || podcast.coverArt.alt} />
      {podcast.contact.social.twitter && (
        <meta name="twitter:site" content={podcast.contact.social.twitter} />
      )}
      
      {/* Episode-specific Twitter player */}
      {episode && (
        <>
          <meta name="twitter:player" content={episode.audio.url} />
          <meta name="twitter:player:width" content="320" />
          <meta name="twitter:player:height" content="180" />
        </>
      )}
      
      {/* Additional SEO Meta Tags */}
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <meta name="author" content={podcast.title} />
      <meta name="language" content={podcast.language} />
      
      {/* Episode-specific meta tags */}
      {episode && (
        <>
          <meta name="keywords" content={episode.seoKeywords.join(', ')} />
          <meta name="article:publisher" content={podcast.website} />
          <meta name="article:author" content={podcast.title} />
        </>
      )}
      
      {/* Favicon and app icons */}
      <link rel="icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="manifest" href="/site.webmanifest" />
      
      {/* RSS Feed */}
      <link 
        rel="alternate" 
        type="application/rss+xml" 
        title={`${podcast.title} RSS Feed`}
        href="/feed.xml" 
      />
      
      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getStructuredData())
        }}
      />
      
      {/* Additional podcast-specific meta tags */}
      <meta name="podcast:author" content={podcast.title} />
      <meta name="podcast:email" content={podcast.contact.email} />
      <meta name="podcast:category" content={podcast.category} />
      <meta name="podcast:language" content={podcast.language} />
      
      {/* Preload critical resources */}
      {episode && (
        <link rel="preload" as="audio" href={episode.audio.url} />
      )}
      
      {/* Theme color for mobile browsers */}
      <meta name="theme-color" content="#3b82f6" />
      <meta name="msapplication-TileColor" content="#3b82f6" />
    </Head>
  );
}
