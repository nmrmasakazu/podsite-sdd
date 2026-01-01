import React from 'react';
import type { GetStaticProps } from 'next';
import Layout from '@/components/layout/Layout';
import SEO from '@/components/common/SEO';
import Hero from '@/components/home/Hero';
import FeaturedEpisode from '@/components/home/FeaturedEpisode';
import { Podcast, Episode } from '@/types';
import { getPodcast, getFeaturedEpisode } from '@/lib/data';

interface HomePageProps {
  podcast: Podcast;
  featuredEpisode: Episode;
}

export default function HomePage({ podcast, featuredEpisode }: HomePageProps) {
  const handlePlayEpisode = (episode: Episode) => {
    console.log(`Playing episode: ${episode.title}`);
  };

  const handlePlayLatest = () => {
    handlePlayEpisode(featuredEpisode);
  };

  const handlePlayFeatured = () => {
    handlePlayEpisode(featuredEpisode);
  };

  return (
    <Layout podcast={podcast}>
      <SEO
        podcast={podcast}
        title={podcast.title}
        description={podcast.description}
        image="/images/og-image.jpg"
        structured={{
          type: 'WebSite',
          name: podcast.title,
          description: podcast.description,
          url: podcast.website,
        }}
      />
      
      {/* Hero Section */}
      <Hero podcast={podcast} onPlayLatest={handlePlayLatest} />
      
      {/* Featured Episode Section */}
      <FeaturedEpisode episode={featuredEpisode} onPlay={handlePlayFeatured} />
      
      {/* Newsletter Signup Section */}
      <section className="py-16 bg-white">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Stay Updated
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Get notified when we release new episodes and exclusive content.
            </p>
            <form className="flex flex-col gap-4 mt-8 sm:flex-row sm:max-w-md sm:mx-auto">
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                className="min-w-0 flex-auto px-4 py-3 text-base text-gray-900 placeholder-gray-500 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
              <button
                type="submit"
                className="flex-none px-6 py-3 text-base font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-4 text-sm text-gray-500">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
      
      {/* Recent Episodes Preview */}
      <section className="py-16 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900">
              Recent Episodes
            </h2>
            <a
              href="/episodes"
              className="text-base font-medium text-blue-600 hover:text-blue-500"
            >
              View all episodes →
            </a>
          </div>
          
          {/* Placeholder for episode preview cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 bg-white border border-gray-200 rounded-lg">
              <p className="text-gray-500 text-center py-8">
                Recent episodes will be displayed here.<br />
                This section will be implemented in the episodes listing feature.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<HomePageProps> = async () => {
  const podcast = getPodcast();
  const featuredEpisode = getFeaturedEpisode();

  return {
    props: {
      podcast,
      featuredEpisode,
    },
  };
};
