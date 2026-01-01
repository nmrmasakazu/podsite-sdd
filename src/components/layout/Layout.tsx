import { ReactNode } from 'react';
import Head from 'next/head';
import Navigation from './Navigation';
import { AudioProvider } from '@/contexts/AudioContext';
import { Podcast } from '@/types';

interface LayoutProps {
  children: ReactNode;
  podcast?: Podcast;
  title?: string;
  description?: string;
  className?: string;
}

export default function Layout({ 
  children, 
  podcast, 
  title, 
  description,
  className = '' 
}: LayoutProps) {
  const pageTitle = title ? (podcast ? `${title} | ${podcast.title}` : title) : (podcast?.title || 'TechTalk Pro');
  const pageDescription = description || podcast?.description || 'Professional insights on technology, innovation, and entrepreneurship';

  return (
    <AudioProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Skip to main content link for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-md z-50"
        >
          Skip to main content
        </a>
        
        {/* Header with navigation */}
        <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-40">
          <Navigation podcast={podcast} />
        </header>
        
        {/* Main content area */}
        <main 
          id="main-content" 
          className={`flex-1 ${className}`}
          role="main"
        >
          {children}
        </main>
        
        {/* Footer */}
        <footer className="bg-gray-900 dark:bg-black text-white">
          <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Podcast info */}
              <div className="col-span-1 md:col-span-2">
                <h3 className="text-lg font-semibold mb-4">{podcast?.title || 'TechTalk Pro'}</h3>
                <p className="text-gray-300 mb-4 max-w-md">
                  {podcast?.tagline || 'Professional insights on technology, innovation, and entrepreneurship'}
                </p>
                {podcast && (
                  <div className="flex space-x-4">
                    <a
                      href={podcast.subscription.apple}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-white transition-colors"
                      aria-label="Listen on Apple Podcasts"
                    >
                      Apple Podcasts
                    </a>
                    <a
                      href={podcast.subscription.spotify}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 hover:text-white transition-colors"
                      aria-label="Listen on Spotify"
                    >
                      Spotify
                    </a>
                  </div>
                )}
              </div>
              
                {podcast && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                      Listen
                    </h4>
                    <ul className="space-y-2">
                      <li>
                        <a
                          href={podcast.subscription.apple}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-300 hover:text-white transition-colors"
                        >
                          Apple Podcasts
                        </a>
                      </li>
                      <li>
                        <a
                          href={podcast.subscription.spotify}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-300 hover:text-white transition-colors"
                        >
                          Spotify
                        </a>
                      </li>
                      <li>
                        <a
                          href={podcast.subscription.google}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-300 hover:text-white transition-colors"
                        >
                          Google Podcasts
                        </a>
                      </li>
                    </ul>
                  </div>
                )}
              
              {/* Contact */}
              <div>
                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                  Contact
                </h4>
                <p className="text-gray-300">
                  <a 
                    href={`mailto:${podcast?.contact.email || 'hello@techtalkpro.com'}`}
                    className="hover:text-white transition-colors"
                  >
                    {podcast?.contact.email || 'hello@techtalkpro.com'}
                  </a>
                </p>
              </div>
            </div>
            
            {/* Copyright */}
            <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
              <p>&copy; {new Date().getFullYear()} {podcast?.title || 'TechTalk Pro'}. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </AudioProvider>
  );
}
