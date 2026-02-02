'use client';

import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface HTML5PlayerProps {
  videoUrl: string;
  className?: string;
}

export function HTML5Player({ videoUrl, className }: HTML5PlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className={cn('relative w-full bg-black rounded-lg overflow-hidden', className)}>
      <video
        ref={videoRef}
        src={videoUrl}
        className="w-full aspect-video"
        controls={false}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onClick={(e) => {
          // Toggle play/pause ao clicar no vídeo
          e.preventDefault();
          togglePlay();
        }}
        onContextMenu={(e) => {
          // Prevenir menu de contexto
          e.preventDefault();
        }}
      />
    </div>
  );
}
