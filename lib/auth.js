import { auth } from '@/app/api/auth/[...nextauth]/route';

/**
 * Get current admin session
 */
export async function getAdminSession() {
  return await auth();
}

/**
 * Check if user is authenticated admin
 */
export async function isAuthenticated() {
  const session = await getAdminSession();
  return !!session?.user;
}

/**
 * Require admin authentication (use in API routes)
 */
export async function requireAuth() {
  const session = await getAdminSession();
  
  if (!session?.user) {
    throw new Error('Unauthorized');
  }
  
  return session;
}
