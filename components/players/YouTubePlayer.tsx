'use client';

import { useEffect, useRef, useState } from 'react';
import { extractYouTubeId } from '@/lib/video-detector';

interface YouTubePlayerProps {
  videoUrl: string;
  className?: string;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export function YouTubePlayer({ videoUrl, className }: YouTubePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);

  const videoId = extractYouTubeId(videoUrl);

  useEffect(() => {
    if (!videoId || !containerRef.current) return;

    // Carregar YouTube IFrame API
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        initializePlayer();
      };
    } else {
      initializePlayer();
    }

    function initializePlayer() {
      if (!containerRef.current || !videoId) return;

      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId: videoId,
        playerVars: {
          enablejsapi: 1,
          modestbranding: 1, // Remove logo do YouTube
          rel: 0, // Não mostra vídeos relacionados
          controls: 1,
          disablekb: 0,
          fs: 1,
          iv_load_policy: 3, // Remove anotações
          origin: window.location.origin,
          showinfo: 0, // Remove informações do vídeo
          cc_load_policy: 0, // Remove legendas automáticas
          playsinline: 1,
        },
        events: {
          onReady: () => {
            setIsReady(true);
          },
          onError: (event: any) => {
            console.error('YouTube Player Error:', event.data);
          },
        },
      });
    }

    return () => {
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch (e) {
          console.error('Error destroying YouTube player:', e);
        }
      }
    };
  }, [videoId]);

  if (!videoId) {
    return (
      <div className={className}>
        <div className="flex items-center justify-center h-64 bg-muted rounded-lg">
          <p className="text-muted-foreground">URL do YouTube inválida</p>
        </div>
      </div>
    );
  }

  useEffect(() => {
    if (isReady && containerRef.current) {
      // Adicionar CSS para remover branding após o player carregar
      const style = document.createElement('style');
      style.textContent = `
        /* Remover branding do YouTube */
        .ytp-watermark,
        .ytp-show-cards-title,
        .ytp-cards-teaser,
        .ytp-ce-element,
        .ytp-youtube-button,
        .ytp-share-button {
          display: none !important;
        }
      `;
      document.head.appendChild(style);

      return () => {
        document.head.removeChild(style);
      };
    }
  }, [isReady]);

  return (
    <div className={className}>
      <div
        ref={containerRef}
        className="w-full aspect-video bg-black rounded-lg overflow-hidden relative"
        style={{ minHeight: '400px' }}
      />
    </div>
  );
}
