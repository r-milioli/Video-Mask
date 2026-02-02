import { z } from 'zod';
import { isValidVideoUrl } from './video-detector';

/**
 * Schema para criar um novo vídeo
 */
export const videoCreateSchema = z.object({
  originalUrl: z
    .string()
    .url('URL inválida')
    .refine((url) => isValidVideoUrl(url), {
      message: 'URL de vídeo inválida',
    }),
  title: z.string().optional().nullable(),
});

/**
 * Schema para atualizar um vídeo
 */
export const videoUpdateSchema = z.object({
  title: z.string().optional().nullable(),
  originalUrl: z
    .string()
    .url('URL inválida')
    .refine((url) => isValidVideoUrl(url), {
      message: 'URL de vídeo inválida',
    })
    .optional(),
});

/**
 * Schema para registro de usuário
 */
export const registerSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres').optional(),
});

/**
 * Schema para login
 */
export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
});
