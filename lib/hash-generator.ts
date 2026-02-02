import { nanoid } from 'nanoid';

/**
 * Gera um ID único mascarado para vídeos
 * @param length - Tamanho do ID (padrão: 12)
 * @returns ID único alfanumérico
 */
export function generateMaskedId(length: number = 12): string {
  return nanoid(length);
}
