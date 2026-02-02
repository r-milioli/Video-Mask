import { db, users } from './index';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcrypt';
import 'dotenv/config';

async function hashPassword(password: string): Promise<string> {
  const saltRounds = 10;
  return bcrypt.hash(password, saltRounds);
}

async function main() {
  console.log('🌱 Iniciando seed...');

  // Criar usuário admin de teste
  const adminEmail = 'admin@example.com';
  const adminPassword = 'admin123';

  const [existingAdmin] = await db
    .select()
    .from(users)
    .where(eq(users.email, adminEmail))
    .limit(1);

  if (!existingAdmin) {
    const hashedPassword = await hashPassword(adminPassword);
    const [admin] = await db
      .insert(users)
      .values({
        email: adminEmail,
        password: hashedPassword,
        name: 'Admin',
      })
      .returning();
    console.log('✅ Usuário admin criado:', admin.email);
  } else {
    console.log('ℹ️  Usuário admin já existe');
  }

  console.log('✅ Seed concluído!');
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    process.exit(0);
  });
