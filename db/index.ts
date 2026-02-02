import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

// Lazy initialization - só cria o pool quando necessário (runtime, não build)
let pool: Pool | null = null;
let dbInstance: ReturnType<typeof drizzle> | null = null;

function getDb() {
  // Durante o build do Next.js, não inicializar o pool
  // O Next.js define process.env.NEXT_RUNTIME durante o build
  if (process.env.NEXT_RUNTIME === undefined && !process.env.DATABASE_URL) {
    // Build time - retornar um mock que nunca será usado
    return {} as ReturnType<typeof drizzle>;
  }

  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL não está definida nas variáveis de ambiente');
  }

  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });
  }

  if (!dbInstance) {
    dbInstance = drizzle(pool, { schema });
  }

  return dbInstance;
}

// Usar Proxy para lazy loading
export const db = new Proxy({} as ReturnType<typeof drizzle>, {
  get(_target, prop) {
    const db = getDb();
    const value = db[prop as keyof typeof db];
    if (typeof value === 'function') {
      return value.bind(db);
    }
    return value;
  },
});

// Exportar schema para uso em outros lugares
export * from './schema';
