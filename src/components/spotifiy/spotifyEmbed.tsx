import React from 'react';

type Props = {
  playlistUrl?: string;
  height?: number;
  title?: string;
  className?: string;
};

export default function SpotifyEmbed({
  playlistUrl = 'https://open.spotify.com/embed/playlist/0pmTwRWwAvZAEt5pUkiPJW?utm_source=generator',
  height = 352,
  title = 'Spotify playlist',
  className = '',
}: Props) {
  return (
    <div className={className} style={{ borderRadius: 12, overflow: 'hidden' }}>
      <iframe
        title={title}
        data-testid="embed-iframe"
        style={{ border: 'none', width: '100%', height }}
        className='w-full h-full rounded-lg border-gray-300 dark:border-gray-700 object-cover'
        src={playlistUrl}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}