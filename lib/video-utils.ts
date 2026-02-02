import { detectVideoType } from './video-detector';
import { generateMaskedId } from './hash-generator';

/**
 * Gera um link mascarado completo
 */
export function generateMaskedLink(maskedId: string, baseUrl?: string): string {
  const base = baseUrl || (typeof window !== 'undefined' ? window.location.origin : '');
  return `${base}/v/${maskedId}`;
}

/**
 * Prepara dados do vídeo para criação
 */
export function prepareVideoData(originalUrl: string, title?: string | null) {
  return {
    originalUrl,
    title: title || null,
    videoType: detectVideoType(originalUrl),
    maskedId: generateMaskedId(),
  };
}

/**
 * Formata data para exibição
 */
export function formatVideoDate(date: Date | string | null | undefined): string {
  if (!date) {
    return 'Data inválida';
  }

  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    
    // Verificar se a data é válida
    if (isNaN(dateObj.getTime())) {
      return 'Data inválida';
    }

    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(dateObj);
  } catch (error) {
    console.error('Erro ao formatar data:', error);
    return 'Data inválida';
  }
}
