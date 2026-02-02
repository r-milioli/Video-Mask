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
      // Parâmetros para remover TODOS os elementos do Vimeo
      iframe.src = `https://player.vimeo.com/video/${videoId}?api=1&title=0&byline=0&portrait=0&badge=0&controls=0&autoplay=0&loop=0&muted=0`;
      iframe.allow = 'autoplay; fullscreen; picture-in-picture';
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.border = 'none';
      iframe.setAttribute('allowfullscreen', 'true');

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

  useEffect(() => {
    // Adicionar CSS para remover elementos do Vimeo
    const style = document.createElement('style');
    style.id = 'vimeo-cleanup-style';
    style.textContent = `
      /* Remover elementos do Vimeo */
      iframe[src*="vimeo"] {
        pointer-events: auto;
      }
    `;
    
    const existingStyle = document.getElementById('vimeo-cleanup-style');
    if (existingStyle) {
      existingStyle.remove();
    }
    
    document.head.appendChild(style);

    return () => {
      const styleToRemove = document.getElementById('vimeo-cleanup-style');
      if (styleToRemove) {
        styleToRemove.remove();
      }
    };
  }, []);

  return (
    <div className={className}>
      <div
        ref={containerRef}
        className="w-full aspect-video bg-black rounded-lg overflow-hidden relative"
        style={{ minHeight: '400px' }}
        onClick={(e) => {
          // Prevenir cliques que possam abrir o Vimeo
          e.stopPropagation();
        }}
        onContextMenu={(e) => {
          // Prevenir menu de contexto
          e.preventDefault();
        }}
      />
    </div>
  );
}

