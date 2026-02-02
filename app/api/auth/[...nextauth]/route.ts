import NextAuth from 'next-auth';
import { authOptions } from '@/lib/auth-config';

// NextAuth v5 - trustHost já está configurado em authOptions
// Garantir que sempre confie no host quando em produção ou quando AUTH_TRUST_HOST estiver definido
const { handlers } = NextAuth({
  ...authOptions,
  trustHost: true, // Sempre true para funcionar com Traefik/proxy reverso
});

export const { GET, POST } = handlers;
