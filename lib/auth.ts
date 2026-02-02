import NextAuth from 'next-auth';
import { authOptions } from './auth-config';

const nextAuth = NextAuth(authOptions);

export const auth = nextAuth.auth;
