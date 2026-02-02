'use client';

import { useEffect, useRef, useState } from 'react';
import { extractVimeoId } from '@/lib/video-detector';

interface VimeoPlayerProps {
  videoUrl: string;
  className?: string;
}

export function VimeoPlayer({ videoUrl, className }: VimeoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);

  const videoId = extractVimeoId(videoUrl);

  useEffect(() => {
    if (!videoId || !containerRef.current) return;

    // Carregar Vimeo Player API
    if (!document.querySelector('script[src*="player.vimeo.com"]')) {
      const script = document.createElement('script');
      script.src = 'https://player.vimeo.com/api/player.js';
      script.async = true;
      document.body.appendChild(script);

      script.onload = () => {
        initializePlayer();
      };
    } else {
      initializePlayer();
    }

    function initializePlayer() {
      if (!containerRef.current || !videoId) return;

      const iframe = document.createElement('iframe');
      // Parâmetros para remover branding do Vimeo
      iframe.src = `https://player.vimeo.com/video/${videoId}?api=1&title=0&byline=0&portrait=0&badge=0`;
      iframe.allow = 'autoplay; fullscreen; picture-in-picture';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = 'none';

      containerRef.current.innerHTML = '';
      containerRef.current.appendChild(iframe);

      // Aguardar carregamento do Vimeo Player API
      const checkVimeo = setInterval(() => {
        if ((window as any).Vimeo?.Player) {
          clearInterval(checkVimeo);
          playerRef.current = new (window as any).Vimeo.Player(iframe);
          setIsReady(true);
        }
      }, 100);

      return () => {
        clearInterval(checkVimeo);
      };
    }

    return () => {
      if (playerRef.current) {
        try {
          playerRef.current.destroy?.();
        } catch (e) {
          console.error('Error destroying Vimeo player:', e);
        }
      }
    };
  }, [videoId]);

  if (!videoId) {
    return (
      <div className={className}>
        <div className="flex items-center justify-center h-64 bg-muted rounded-lg">
          <p className="text-muted-foreground">URL do Vimeo inválida</p>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div
        ref={containerRef}
        className="w-full aspect-video bg-black rounded-lg overflow-hidden"
        style={{ minHeight: '400px' }}
      />
    </div>
  );
}

