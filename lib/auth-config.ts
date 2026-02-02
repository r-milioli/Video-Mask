import 'dotenv/config';
import type { NextAuthConfig } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { db, users } from '@/db';
import { eq } from 'drizzle-orm';
import bcrypt from 'bcrypt';

export const authOptions: NextAuthConfig = {
  trustHost: true, // Sempre confiar no host quando atrás de proxy reverso
  // NextAuth v5 usa automaticamente 'authjs.session-token' como nome do cookie
  // Em produção, adiciona o prefixo __Secure- automaticamente
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          console.error('[Auth] Credenciais não fornecidas');
          throw new Error('Email e senha são obrigatórios');
        }

        const email = credentials.email as string;
        const password = credentials.password as string;

        try {
          console.log('[Auth] Tentando autenticar usuário:', email);
          console.log('[Auth] DATABASE_URL disponível:', !!process.env.DATABASE_URL);
          
          // Verificar conexão com o banco
          const [user] = await db
            .select()
            .from(users)
            .where(eq(users.email, email))
            .limit(1);

          if (!user) {
            console.error('[Auth] Usuário não encontrado:', email);
            // Não lançar erro, apenas retornar null para NextAuth mostrar mensagem padrão
            return null;
          }

          console.log('[Auth] Usuário encontrado, verificando senha...');
          const isPasswordValid = await bcrypt.compare(
            password,
            user.password
          );

          if (!isPasswordValid) {
            console.error('[Auth] Senha inválida para usuário:', email);
            // Não lançar erro, apenas retornar null para NextAuth mostrar mensagem padrão
            return null;
          }

          console.log('[Auth] Autenticação bem-sucedida para:', email);
          return {
            id: user.id,
            email: user.email,
            name: user.name || undefined,
          };
        } catch (error) {
          console.error('[Auth] Erro durante autenticação:', error);
          // Em caso de erro de conexão ou outro erro, retornar null
          // O NextAuth vai mostrar a mensagem de erro padrão
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/login',
    signOut: '/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
      }
      return session;
    },
    async redirect({ url, baseUrl }) {
      // Se a URL começar com baseUrl, permitir o redirecionamento
      if (url.startsWith(baseUrl)) {
        return url;
      }
      // Se a URL for relativa, adicionar baseUrl
      if (url.startsWith('/')) {
        return `${baseUrl}${url}`;
      }
      // Caso contrário, redirecionar para o dashboard
      return `${baseUrl}/dashboard`;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === 'development',
};
