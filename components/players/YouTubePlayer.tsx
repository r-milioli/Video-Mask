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
          controls: 0, // Remove controles completamente
          disablekb: 1, // Desabilita teclado
          fs: 0, // Remove botão de tela cheia
          iv_load_policy: 3, // Remove anotações
          origin: window.location.origin,
          showinfo: 0, // Remove informações do vídeo
          cc_load_policy: 0, // Remove legendas automáticas
          playsinline: 1,
          autoplay: 0,
          loop: 0,
          mute: 0,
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
      // Adicionar CSS MUITO agressivo para remover TODOS os elementos do YouTube
      const style = document.createElement('style');
      style.id = 'youtube-cleanup-style';
      style.textContent = `
        /* Remover TODOS os elementos do YouTube - CSS Agressivo */
        .ytp-watermark,
        .ytp-show-cards-title,
        .ytp-cards-teaser,
        .ytp-ce-element,
        .ytp-youtube-button,
        .ytp-share-button,
        .ytp-title,
        .ytp-chrome-top,
        .ytp-chrome-bottom,
        .ytp-gradient-top,
        .ytp-gradient-bottom,
        .ytp-progress-bar-container,
        .ytp-progress-bar,
        .ytp-scroll-min,
        .ytp-scroll-max,
        .ytp-pause-overlay,
        .ytp-impression-link,
        .ytp-ce-shadow,
        .ytp-ce-covering-overlay,
        .ytp-ce-size-1920,
        .ytp-ce-size-1280,
        .ytp-ce-size-853,
        .ytp-ce-size-640,
        .ytp-ce-size-426,
        .ytp-ce-size-256,
        .ytp-ce-size-128,
        .ytp-ce-size-96,
        .ytp-ce-size-64,
        .ytp-ce-size-48,
        .ytp-ce-size-32,
        .ytp-ce-size-16,
        .ytp-ce-size-8,
        .ytp-ce-size-4,
        .ytp-ce-size-2,
        .ytp-ce-size-1,
        .ytp-ce-element-show,
        .ytp-ce-element-hide,
        .ytp-ce-covering-image,
        .ytp-ce-covering-icon,
        .ytp-ce-covering-icon-button,
        .ytp-ce-covering-text,
        .ytp-ce-covering-text-header,
        .ytp-ce-covering-text-body,
        .ytp-ce-covering-link,
        .ytp-ce-shadow,
        .ytp-ce-shadow-light,
        .ytp-ce-shadow-dark,
        .ytp-ce-shadow-transition,
        .ytp-ce-shadow-fade-in,
        .ytp-ce-shadow-fade-out,
        .ytp-ce-shadow-fade-in-out,
        .ytp-ce-shadow-slide-in,
        .ytp-ce-shadow-slide-out,
        .ytp-ce-shadow-slide-in-out,
        .ytp-ce-shadow-zoom-in,
        .ytp-ce-shadow-zoom-out,
        .ytp-ce-shadow-zoom-in-out,
        .ytp-ce-shadow-rotate-in,
        .ytp-ce-shadow-rotate-out,
        .ytp-ce-shadow-rotate-in-out,
        .ytp-ce-shadow-scale-in,
        .ytp-ce-shadow-scale-out,
        .ytp-ce-shadow-scale-in-out,
        .ytp-ce-shadow-bounce-in,
        .ytp-ce-shadow-bounce-out,
        .ytp-ce-shadow-bounce-in-out,
        .ytp-ce-shadow-elastic-in,
        .ytp-ce-shadow-elastic-out,
        .ytp-ce-shadow-elastic-in-out,
        .ytp-ce-shadow-back-in,
        .ytp-ce-shadow-back-out,
        .ytp-ce-shadow-back-in-out,
        .ytp-ce-shadow-flip-in,
        .ytp-ce-shadow-flip-out,
        .ytp-ce-shadow-flip-in-out,
        .ytp-ce-shadow-light-speed-in,
        .ytp-ce-shadow-light-speed-out,
        .ytp-ce-shadow-light-speed-in-out,
        .ytp-ce-shadow-specials-in,
        .ytp-ce-shadow-specials-out,
        .ytp-ce-shadow-specials-in-out,
        /* Remover botão de play do YouTube */
        .ytp-large-play-button,
        .ytp-cued-thumbnail-overlay,
        .ytp-cued-thumbnail-overlay-image,
        .ytp-large-play-button,
        .ytp-button,
        .ytp-pause-overlay,
        .ytp-pause-overlay-container,
        /* Remover logo do YouTube */
        .ytp-watermark,
        .ytp-watermark-logo,
        .ytp-watermark-icon,
        /* Remover todos os botões e controles */
        .ytp-chrome-controls,
        .ytp-chrome-top,
        .ytp-chrome-bottom,
        .ytp-right-controls,
        .ytp-left-controls,
        .ytp-volume-panel,
        .ytp-time-display,
        .ytp-settings-button,
        .ytp-fullscreen-button,
        .ytp-miniplayer-button,
        .ytp-size-button,
        .ytp-pip-button,
        /* Remover elementos de anotação e cards */
        .ytp-ce-element,
        .ytp-ce-shadow,
        .ytp-ce-covering-overlay,
        .ytp-ce-covering-image,
        .ytp-ce-covering-icon,
        .ytp-ce-covering-icon-button,
        .ytp-ce-covering-text,
        .ytp-ce-covering-link,
        /* Remover elementos de informação */
        .ytp-title,
        .ytp-title-channel,
        .ytp-title-expanded-heading,
        .ytp-title-expanded-content,
        .ytp-title-link,
        .ytp-title-text,
        .ytp-title-fullerscreen-link,
        /* Remover elementos de compartilhamento */
        .ytp-share-button,
        .ytp-share-panel,
        .ytp-share-panel-close,
        .ytp-share-panel-inner-content,
        /* Remover elementos de anotação */
        .ytp-annotation,
        .ytp-annotation-type-text,
        .ytp-annotation-type-link,
        .ytp-annotation-type-highlight,
        .ytp-annotation-type-label,
        .ytp-annotation-type-popup,
        .ytp-annotation-type-pause,
        .ytp-annotation-type-subscribe,
        /* Remover elementos de informação do vídeo */
        .ytp-show-info,
        .ytp-info,
        .ytp-info-panel,
        .ytp-info-panel-content,
        .ytp-info-panel-action,
        .ytp-info-panel-action-item,
        /* Remover elementos de cards */
        .ytp-cards-teaser,
        .ytp-cards-teaser-box,
        .ytp-cards-teaser-text,
        .ytp-cards-teaser-image,
        .ytp-cards-teaser-link,
        /* Remover elementos de end screen */
        .ytp-endscreen,
        .ytp-endscreen-content,
        .ytp-endscreen-next,
        .ytp-endscreen-previous,
        .ytp-endscreen-next-container,
        .ytp-endscreen-previous-container,
        /* Remover elementos de menu */
        .ytp-menuitem,
        .ytp-menuitem-content,
        .ytp-menuitem-label,
        .ytp-menuitem-icon,
        /* Remover elementos de qualidade */
        .ytp-quality-menu,
        .ytp-quality-menu-button,
        .ytp-quality-menu-content,
        .ytp-quality-menu-item,
        /* Remover elementos de velocidade */
        .ytp-speed-menu,
        .ytp-speed-menu-button,
        .ytp-speed-menu-content,
        .ytp-speed-menu-item,
        /* Remover elementos de legendas */
        .ytp-caption-window-container,
        .ytp-caption-window,
        .ytp-caption-segment,
        .ytp-caption-window-text,
        /* Remover elementos de anúncios */
        .ytp-ad-overlay-container,
        .ytp-ad-overlay,
        .ytp-ad-overlay-image,
        .ytp-ad-overlay-text,
        .ytp-ad-overlay-link,
        .ytp-ad-overlay-close-button,
        .ytp-ad-text,
        .ytp-ad-skip-button,
        .ytp-ad-skip-button-container,
        .ytp-ad-overlay-container,
        .ytp-ad-overlay-slot,
        .ytp-ad-text,
        .ytp-ad-skip-button,
        .ytp-ad-skip-button-container,
        .ytp-ad-overlay-container,
        .ytp-ad-overlay-slot,
        .ytp-ad-overlay-image,
        .ytp-ad-overlay-text,
        .ytp-ad-overlay-link,
        .ytp-ad-overlay-close-button,
        /* Remover elementos de notificação */
        .ytp-notification,
        .ytp-notification-content,
        .ytp-notification-text,
        .ytp-notification-action,
        /* Remover elementos de tooltip */
        .ytp-tooltip,
        .ytp-tooltip-text,
        .ytp-tooltip-bg,
        .ytp-tooltip-arrow,
        /* Remover elementos de loading */
        .ytp-spinner,
        .ytp-spinner-container,
        .ytp-spinner-circle,
        .ytp-spinner-svg,
        /* Remover elementos de erro */
        .ytp-error,
        .ytp-error-content,
        .ytp-error-message,
        .ytp-error-action,
        /* Remover elementos de preview */
        .ytp-preview-ad,
        .ytp-preview-ad-container,
        .ytp-preview-ad-image,
        .ytp-preview-ad-text,
        .ytp-preview-ad-link,
        /* Remover elementos de subscribe */
        .ytp-subscribe-button,
        .ytp-subscribe-button-text,
        .ytp-subscribe-button-icon,
        /* Remover elementos de like/dislike */
        .ytp-like-button,
        .ytp-dislike-button,
        .ytp-like-button-renderer,
        .ytp-dislike-button-renderer,
        /* Remover elementos de comentários */
        .ytp-comments-button,
        .ytp-comments-panel,
        .ytp-comments-panel-content,
        /* Remover elementos de playlist */
        .ytp-playlist-button,
        .ytp-playlist-panel,
        .ytp-playlist-panel-content,
        /* Remover elementos de watch later */
        .ytp-watch-later-button,
        .ytp-watch-later-button-renderer,
        /* Remover elementos de share */
        .ytp-share-button,
        .ytp-share-panel,
        .ytp-share-panel-close,
        .ytp-share-panel-inner-content,
        /* Remover elementos de more */
        .ytp-more-button,
        .ytp-more-menu,
        .ytp-more-menu-content,
        .ytp-more-menu-item,
        /* Remover elementos de settings */
        .ytp-settings-button,
        .ytp-settings-menu,
        .ytp-settings-menu-content,
        .ytp-settings-menu-item,
        /* Remover elementos de fullscreen */
        .ytp-fullscreen-button,
        .ytp-fullscreen-button-container,
        /* Remover elementos de picture-in-picture */
        .ytp-pip-button,
        .ytp-pip-button-container,
        /* Remover elementos de miniplayer */
        .ytp-miniplayer-button,
        .ytp-miniplayer-button-container,
        /* Remover elementos de theater mode */
        .ytp-size-button,
        .ytp-size-button-container,
        /* Remover elementos de volume */
        .ytp-volume-panel,
        .ytp-volume-slider,
        .ytp-volume-slider-handle,
        .ytp-volume-slider-track,
        .ytp-mute-button,
        .ytp-mute-button-container,
        /* Remover elementos de time */
        .ytp-time-display,
        .ytp-time-current,
        .ytp-time-separator,
        .ytp-time-duration,
        .ytp-time-display-container,
        /* Remover elementos de progress */
        .ytp-progress-bar-container,
        .ytp-progress-bar,
        .ytp-progress-bar-padding,
        .ytp-progress-bar-container,
        .ytp-progress-list,
        .ytp-scrubber-container,
        .ytp-scrubber-button,
        .ytp-scrubber-pull-indicator,
        .ytp-load-progress,
        .ytp-play-progress,
        .ytp-hover-progress,
        .ytp-ad-progress,
        .ytp-ad-progress-list,
        .ytp-ad-progress-container,
        /* Remover elementos de live */
        .ytp-live-badge,
        .ytp-live-badge-container,
        .ytp-live-badge-text,
        .ytp-live-badge-icon,
        /* Remover elementos de replay */
        .ytp-replay-button,
        .ytp-replay-button-container,
        /* Remover elementos de next */
        .ytp-next-button,
        .ytp-next-button-container,
        /* Remover elementos de previous */
        .ytp-previous-button,
        .ytp-previous-button-container,
        /* Remover elementos de autoplay */
        .ytp-autoplay-button,
        .ytp-autoplay-button-container,
        /* Remover elementos de related */
        .ytp-related-button,
        .ytp-related-button-container,
        /* Remover elementos de watch later */
        .ytp-watch-later-button,
        .ytp-watch-later-button-container,
        /* Remover elementos de share */
        .ytp-share-button,
        .ytp-share-button-container,
        /* Remover elementos de more */
        .ytp-more-button,
        .ytp-more-button-container,
        /* Remover elementos de settings */
        .ytp-settings-button,
        .ytp-settings-button-container,
        /* Remover elementos de fullscreen */
        .ytp-fullscreen-button,
        .ytp-fullscreen-button-container,
        /* Remover elementos de picture-in-picture */
        .ytp-pip-button,
        .ytp-pip-button-container,
        /* Remover elementos de miniplayer */
        .ytp-miniplayer-button,
        .ytp-miniplayer-button-container,
        /* Remover elementos de theater mode */
        .ytp-size-button,
        .ytp-size-button-container,
        /* Remover elementos de volume */
        .ytp-volume-panel,
        .ytp-volume-slider,
        .ytp-volume-slider-handle,
        .ytp-volume-slider-track,
        .ytp-mute-button,
        .ytp-mute-button-container,
        /* Remover elementos de time */
        .ytp-time-display,
        .ytp-time-current,
        .ytp-time-separator,
        .ytp-time-duration,
        .ytp-time-display-container,
        /* Remover elementos de progress */
        .ytp-progress-bar-container,
        .ytp-progress-bar,
        .ytp-progress-bar-padding,
        .ytp-progress-bar-container,
        .ytp-progress-list,
        .ytp-scrubber-container,
        .ytp-scrubber-button,
        .ytp-scrubber-pull-indicator,
        .ytp-load-progress,
        .ytp-play-progress,
        .ytp-hover-progress,
        .ytp-ad-progress,
        .ytp-ad-progress-list,
        .ytp-ad-progress-container {
          display: none !important;
          visibility: hidden !important;
          opacity: 0 !important;
          pointer-events: none !important;
          width: 0 !important;
          height: 0 !important;
          margin: 0 !important;
          padding: 0 !important;
          border: none !important;
          background: none !important;
          position: absolute !important;
          left: -9999px !important;
          top: -9999px !important;
        }
        
        /* Esconder iframe do YouTube mas manter funcionalidade */
        iframe[id*="youtube"] {
          pointer-events: auto;
        }
        
        /* Remover qualquer elemento que contenha "youtube" no ID ou classe */
        [id*="youtube"],
        [class*="youtube"],
        [id*="yt"],
        [class*="yt"] {
          pointer-events: none !important;
        }
        
        /* Permitir apenas o iframe principal */
        iframe[id*="youtube"][src*="youtube.com/embed"] {
          pointer-events: auto !important;
        }
      `;
      
      // Remover estilo anterior se existir
      const existingStyle = document.getElementById('youtube-cleanup-style');
      if (existingStyle) {
        existingStyle.remove();
      }
      
      document.head.appendChild(style);

      // Observer para remover elementos que aparecem dinamicamente
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === 1) { // Element node
              const element = node as HTMLElement;
              // Remover qualquer elemento com classes do YouTube
              if (element.classList && (
                element.classList.toString().includes('ytp-') ||
                element.id?.includes('youtube') ||
                element.id?.includes('yt-')
              )) {
                element.style.display = 'none';
                element.style.visibility = 'hidden';
                element.style.opacity = '0';
                element.style.pointerEvents = 'none';
                element.remove(); // Remover completamente do DOM
              }
              
              // Remover também elementos filhos
              const youtubeElements = element.querySelectorAll('[class*="ytp-"], [id*="youtube"], [id*="yt-"]');
              youtubeElements.forEach((el) => {
                (el as HTMLElement).style.display = 'none';
                (el as HTMLElement).style.visibility = 'hidden';
                (el as HTMLElement).style.opacity = '0';
                (el as HTMLElement).style.pointerEvents = 'none';
                el.remove();
              });
            }
          });
        });
      });

      // Observar mudanças no container e em todo o documento
      if (containerRef.current) {
        observer.observe(containerRef.current, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class', 'id']
        });
      }
      
      // Também observar mudanças no body para pegar elementos que aparecem fora do container
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'id']
      });

      // Intervalo para remover elementos que aparecem periodicamente
      const cleanupInterval = setInterval(() => {
        if (containerRef.current) {
          // Remover todos os elementos com classes do YouTube
          const youtubeElements = containerRef.current.querySelectorAll('[class*="ytp-"], [id*="youtube"], [id*="yt-"]');
          youtubeElements.forEach((el) => {
            (el as HTMLElement).style.display = 'none';
            (el as HTMLElement).style.visibility = 'hidden';
            (el as HTMLElement).style.opacity = '0';
            (el as HTMLElement).style.pointerEvents = 'none';
            el.remove();
          });
          
          // Remover também do body
          const bodyYoutubeElements = document.body.querySelectorAll('[class*="ytp-"]:not(iframe), [id*="youtube"]:not(iframe), [id*="yt-"]:not(iframe)');
          bodyYoutubeElements.forEach((el) => {
            if (!containerRef.current?.contains(el)) {
              (el as HTMLElement).style.display = 'none';
              (el as HTMLElement).style.visibility = 'hidden';
              (el as HTMLElement).style.opacity = '0';
              (el as HTMLElement).style.pointerEvents = 'none';
            }
          });
        }
      }, 100); // Verificar a cada 100ms

      // Adicionar overlay para bloquear cliques que redirecionam
      const overlay = document.createElement('div');
      overlay.id = 'youtube-blocker-overlay';
      overlay.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 9999;
        pointer-events: none;
        background: transparent;
      `;
      
      if (containerRef.current) {
        containerRef.current.style.position = 'relative';
        const existingOverlay = containerRef.current.querySelector('#youtube-blocker-overlay');
        if (!existingOverlay) {
          containerRef.current.appendChild(overlay);
        }
      }

      return () => {
        observer.disconnect();
        clearInterval(cleanupInterval);
        const styleToRemove = document.getElementById('youtube-cleanup-style');
        if (styleToRemove) {
          styleToRemove.remove();
        }
        const overlayToRemove = document.getElementById('youtube-blocker-overlay');
        if (overlayToRemove && overlayToRemove.parentNode) {
          overlayToRemove.parentNode.removeChild(overlayToRemove);
        }
      };
    }
  }, [isReady]);

  return (
    <div className={className}>
      <div
        ref={containerRef}
        className="w-full aspect-video bg-black rounded-lg overflow-hidden relative"
        style={{ minHeight: '400px', pointerEvents: 'auto' }}
        onClick={(e) => {
          // Prevenir cliques que possam abrir o YouTube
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
