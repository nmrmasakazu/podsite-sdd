import React from 'react';
import Image from 'next/image';
import { PlayIcon, ClockIcon, CalendarIcon } from '@heroicons/react/24/solid';
import { Episode } from '@/types';
import { formatDate, formatDuration } from '@/lib/data';

interface FeaturedEpisodeProps {
  episode: Episode;
  onPlay: () => void;
}

export default function FeaturedEpisode({ episode, onPlay }: FeaturedEpisodeProps) {
  return (
    <section className="py-16 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Latest Episode
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Catch up on our most recent conversation
          </p>
        </div>

        {/* Featured Episode Card */}
        <div className="max-w-4xl mx-auto">
          <div className="overflow-hidden bg-white rounded-lg shadow-lg">
            <div className="md:flex">
              {/* Episode Artwork */}
              <div className="md:flex-shrink-0">
                <div className="relative w-full h-48 md:w-64 md:h-64">
                  <Image
                    src={episode.artwork?.url || '/images/episodes/default.jpg'}
                    alt={episode.artwork?.alt || `${episode.title} episode artwork`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 256px"
                    priority
                  />
                </div>
              </div>

              {/* Episode Content */}
              <div className="flex-1 p-6 md:p-8">
                {/* Episode Number & Date */}
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <span className="font-medium">Episode {episode.episodeNumber}</span>
                  <span className="mx-2">•</span>
                  <div className="flex items-center">
                    <CalendarIcon className="w-4 h-4 mr-1" />
                    {formatDate(episode.publishedAt)}
                  </div>
                  <span className="mx-2">•</span>
                  <div className="flex items-center">
                    <ClockIcon className="w-4 h-4 mr-1" />
                    {formatDuration(episode.duration)}
                  </div>
                </div>

                {/* Episode Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {episode.title}
                </h3>

                {/* Episode Description */}
                <p className="text-gray-600 leading-relaxed mb-6">
                  {episode.description}
                </p>

                {/* Episode Meta */}
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-6">
                  {episode.guests && episode.guests.length > 0 && (
                    <div>
                      <span className="font-medium">Guests:</span>{' '}
                      {episode.guests.map(guest => guest.name).join(', ')}
                    </div>
                  )}
                </div>

                {/* Tags */}
                {episode.topics.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {episode.topics.map((topic) => (
                      <span
                        key={topic}
                        className="inline-flex items-center px-3 py-1 text-xs font-medium text-blue-800 bg-blue-100 rounded-full"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                )}

                {/* Play Button */}
                <button
                  onClick={onPlay}
                  className="inline-flex items-center px-6 py-3 text-base font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
                >
                  <PlayIcon className="w-5 h-5 mr-2" aria-hidden="true" />
                  Play Episode
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Show Notes Preview */}
        {episode.transcript?.available && (
          <div className="max-w-4xl mx-auto mt-8">
            <div className="p-6 bg-white border border-gray-200 rounded-lg">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">
                Episode Highlights
              </h4>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 line-clamp-3">
                  {episode.summary}
                </p>
              </div>
              {episode.transcript?.url && (
                <a 
                  href={episode.transcript.url}
                  className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-500"
                >
                  Read full transcript →
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
