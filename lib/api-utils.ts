import { NextResponse } from 'next/server';

/**
 * Resposta de sucesso padronizada
 */
export function successResponse<T>(data: T, status: number = 200) {
  return NextResponse.json(
    {
      success: true,
      data,
    },
    { status }
  );
}

/**
 * Resposta de erro padronizada
 */
export function errorResponse(
  message: string,
  status: number = 400,
  errors?: Record<string, string[]>
) {
  return NextResponse.json(
    {
      success: false,
      error: message,
      ...(errors && { errors }),
    },
    { status }
  );
}

/**
 * Resposta de erro não autorizado
 */
export function unauthorizedResponse(message: string = 'Não autorizado') {
  return errorResponse(message, 401);
}

/**
 * Resposta de erro não encontrado
 */
export function notFoundResponse(message: string = 'Recurso não encontrado') {
  return errorResponse(message, 404);
}

/**
 * Resposta de erro do servidor
 */
export function serverErrorResponse(message: string = 'Erro interno do servidor') {
  return errorResponse(message, 500);
}
