'use client';

import { detectVideoType } from '@/lib/video-detector';
import { YouTubePlayer } from './YouTubePlayer';
import { VimeoPlayer } from './VimeoPlayer';
import { HTML5Player } from './HTML5Player';

interface VideoPlayerProps {
  videoUrl: string;
  videoType?: 'youtube' | 'vimeo' | 'direct';
  className?: string;
}

export function VideoPlayer({ videoUrl, videoType, className }: VideoPlayerProps) {
  const detectedType = videoType || detectVideoType(videoUrl);

  switch (detectedType) {
    case 'youtube':
      return <YouTubePlayer videoUrl={videoUrl} className={className} />;
    case 'vimeo':
      return <VimeoPlayer videoUrl={videoUrl} className={className} />;
    case 'direct':
      return <HTML5Player videoUrl={videoUrl} className={className} />;
    default:
      return (
        <div className={className}>
          <div className="flex items-center justify-center h-64 bg-muted rounded-lg">
            <p className="text-muted-foreground">Tipo de vídeo não suportado</p>
          </div>
        </div>
      );
  }
}
