import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PlayIcon, ClockIcon, CalendarIcon } from '@heroicons/react/24/solid';
import { Episode } from '@/types';
import { formatDate, formatDuration } from '@/lib/data';

interface EpisodeCardProps {
  episode: Episode;
  onPlay: (episode: Episode) => void;
  showArtwork?: boolean;
  compact?: boolean;
  className?: string;
}

export default function EpisodeCard({ 
  episode, 
  onPlay, 
  showArtwork = true, 
  compact = false,
  className = '' 
}: EpisodeCardProps) {
  return (
    <div className={`bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 ${className}`}>
      {showArtwork && (
        <div className="aspect-square relative overflow-hidden rounded-t-lg">
          <Image
            src={episode.artwork?.url || '/images/episodes/default.jpg'}
            alt={episode.artwork?.alt || `${episode.title} episode artwork`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {episode.featured && (
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                Featured
              </span>
            </div>
          )}
        </div>
      )}
      
      <div className={`p-4 ${compact ? 'p-3' : 'p-6'}`}>
        {/* Episode Meta */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
          <div className="flex items-center space-x-3">
            <span className="font-medium">Episode {episode.episodeNumber}</span>
            <div className="flex items-center">
              <CalendarIcon className="w-3 h-3 mr-1" />
              {formatDate(episode.publishedAt)}
            </div>
            <div className="flex items-center">
              <ClockIcon className="w-3 h-3 mr-1" />
              {formatDuration(episode.duration)}
            </div>
          </div>
        </div>

        {/* Episode Title */}
        <h3 className={`font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors ${compact ? 'text-lg' : 'text-xl'}`}>
          <Link href={`/episodes/${episode.id}`}>
            {episode.title}
          </Link>
        </h3>

        {/* Episode Summary */}
        <p className={`text-gray-600 leading-relaxed mb-4 ${compact ? 'line-clamp-2' : 'line-clamp-3'}`}>
          {episode.summary}
        </p>

        {/* Episode Topics */}
        {episode.topics.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {episode.topics.slice(0, compact ? 2 : 4).map((topic) => (
              <span
                key={topic}
                className="inline-flex items-center px-2 py-1 text-xs font-medium text-blue-800 bg-blue-100 rounded-md"
              >
                {topic}
              </span>
            ))}
            {episode.topics.length > (compact ? 2 : 4) && (
              <span className="inline-flex items-center px-2 py-1 text-xs font-medium text-gray-500 bg-gray-100 rounded-md">
                +{episode.topics.length - (compact ? 2 : 4)} more
              </span>
            )}
          </div>
        )}

        {/* Episode Guests */}
        {episode.guests && episode.guests.length > 0 && (
          <div className="text-sm text-gray-600 mb-4">
            <span className="font-medium">Guest{episode.guests.length > 1 ? 's' : ''}:</span>{' '}
            {episode.guests.map(guest => guest.name).join(', ')}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => onPlay(episode)}
            className="inline-flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            <PlayIcon className="w-4 h-4 mr-2" />
            Play
          </button>
          
          <div className="flex items-center space-x-3">
            {episode.transcript?.available && (
              <Link
                href={episode.transcript.url || `#`}
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              >
                Transcript
              </Link>
            )}
            
            <Link
              href={`/episodes/${episode.id}`}
              className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors"
            >
              Details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
