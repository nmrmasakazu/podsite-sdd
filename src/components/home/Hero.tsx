import React from 'react';
import Link from 'next/link';
import { PlayIcon } from '@heroicons/react/24/solid';
import { Podcast } from '@/types';

interface HeroProps {
  podcast: Podcast;
  onPlayLatest?: () => void;
}

export default function Hero({ podcast, onPlayLatest }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 bg-black opacity-50"></div>
      
      {/* Content */}
      <div className="relative px-4 py-16 mx-auto max-w-7xl sm:px-6 lg:px-8 lg:py-24">
        <div className="text-center">
          {/* Podcast Title */}
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {podcast.title}
          </h1>
          
          {/* Podcast Description */}
          <p className="max-w-3xl mx-auto mt-6 text-xl leading-8 text-gray-300">
            {podcast.description}
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-8 text-sm text-gray-300">
            <div className="flex items-center space-x-2">
              <span className="font-semibold">20+</span>
              <span>Episodes</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="font-semibold">{podcast.category}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="font-semibold">Since {new Date(podcast.createdAt).getFullYear()}</span>
            </div>
          </div>
          
          {/* Call-to-Action Buttons */}
          <div className="flex flex-col items-center justify-center gap-4 mt-10 sm:flex-row">
            {/* Play Latest Episode */}
            <button
              onClick={onPlayLatest}
              className="inline-flex items-center px-6 py-3 text-base font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
            >
              <PlayIcon className="w-5 h-5 mr-2" aria-hidden="true" />
              Play Latest Episode
            </button>
            
            {/* Browse All Episodes */}
            <Link
              href="/episodes"
              className="inline-flex items-center px-6 py-3 text-base font-medium text-blue-600 bg-white border border-transparent rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
            >
              Browse All Episodes
            </Link>
          </div>
          
          {/* Subscribe Options */}
          <div className="mt-12">
            <p className="text-sm text-gray-300 mb-4">
              Subscribe & never miss an episode
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={podcast.subscription.apple}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-300 border border-gray-300 rounded-md hover:text-white hover:border-white transition-colors duration-200"
              >
                Apple Podcasts
              </a>
              <a
                href={podcast.subscription.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-300 border border-gray-300 rounded-md hover:text-white hover:border-white transition-colors duration-200"
              >
                Spotify
              </a>
              <a
                href={podcast.subscription.google}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-300 border border-gray-300 rounded-md hover:text-white hover:border-white transition-colors duration-200"
              >
                Google Podcasts
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
