import { NextRequest } from 'next/server';
import { db, users } from '@/db';
import { eq } from 'drizzle-orm';
import { registerSchema } from '@/lib/validators';
import { hashPassword } from '@/lib/auth-utils';
import { successResponse, errorResponse } from '@/lib/api-utils';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = registerSchema.parse(body);

    // Verificar se o email já existe
    const [existingUser] = await db
      .select()
      .from(users)
      .where(eq(users.email, validatedData.email))
      .limit(1);

    if (existingUser) {
      return errorResponse('Email já cadastrado', 400);
    }

    // Hash da senha
    const hashedPassword = await hashPassword(validatedData.password);

    // Criar usuário
    const [user] = await db
      .insert(users)
      .values({
        email: validatedData.email,
        password: hashedPassword,
        name: validatedData.name || null,
      })
      .returning({
        id: users.id,
        email: users.email,
        name: users.name,
        createdAt: users.createdAt,
      });

    return successResponse(user, 201);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return errorResponse('Dados inválidos', 400, error.flatten().fieldErrors);
    }
    console.error('Register error:', error);
    return errorResponse('Erro ao criar usuário', 500);
  }
}
