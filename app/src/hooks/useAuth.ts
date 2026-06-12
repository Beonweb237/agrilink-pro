import { useState, useEffect, useCallback } from 'react';

export type UserRole = 'producer' | 'distributor' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  company?: string;
  location?: string;
  region?: string;
}

export interface AuthState {
  user: AuthUser | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  loginTime: string | null;
}

const STORAGE_KEY = 'agrilink_auth';

const TEST_USERS: Record<string, { password: string; user: AuthUser }> = {
  'coop.chn@email.cm': {
    password: 'demo123',
    user: {
      id: 'p-test',
      name: 'Coop\u00e9rative du Haut-Nkam',
      email: 'coop.chn@email.cm',
      role: 'producer',
      company: 'Coop\u00e9rative du Haut-Nkam (CHN)',
      location: 'Bafoussam',
      region: 'Ouest',
      avatar: '/producer-1.jpg',
    },
  },
  'cds.douala@email.cm': {
    password: 'demo123',
    user: {
      id: 'd-test',
      name: 'Cameroun Distribution SARL',
      email: 'cds.douala@email.cm',
      role: 'distributor',
      company: 'Cameroun Distribution SARL',
      location: 'Douala',
      region: 'Littoral',
      avatar: '/producer-3.jpg',
    },
  },
  'admin@agrilink.pro': {
    password: 'admin123',
    user: {
      id: 'a-test',
      name: 'Administrateur',
      email: 'admin@agrilink.pro',
      role: 'admin',
      avatar: '/producer-4.jpg',
    },
  },
};

function getRedirectPath(role: UserRole): string {
  switch (role) {
    case 'producer':
      return '/dashboard/producer';
    case 'distributor':
      return '/dashboard/distributor';
    case 'admin':
      return '/dashboard/admin';
    default:
      return '/';
  }
}

export function useAuth() {
  const [auth, setAuth] = useState<AuthState>({
    user: null,
    role: null,
    isAuthenticated: false,
    loginTime: null,
  });
  const [isLoading, setIsLoading] = useState(true);

  // Load auth from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as AuthState;
        if (parsed.isAuthenticated && parsed.user) {
          setAuth(parsed);
        }
      }
    } catch {
      // ignore corrupted storage
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback((email: string, password: string): { success: boolean; error?: string } => {
    const testUser = TEST_USERS[email.toLowerCase().trim()];
    if (!testUser) {
      return { success: false, error: 'Email ou mot de passe incorrect' };
    }
    if (testUser.password !== password) {
      return { success: false, error: 'Email ou mot de passe incorrect' };
    }

    const newAuth: AuthState = {
      user: testUser.user,
      role: testUser.user.role,
      isAuthenticated: true,
      loginTime: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(newAuth));
    setAuth(newAuth);
    return { success: true };
  }, []);

  const quickLogin = useCallback((role: UserRole): void => {
    let email: string;
    switch (role) {
      case 'producer':
        email = 'coop.chn@email.cm';
        break;
      case 'distributor':
        email = 'cds.douala@email.cm';
        break;
      case 'admin':
        email = 'admin@agrilink.pro';
        break;
    }
    const testUser = TEST_USERS[email];
    if (!testUser) return;

    const newAuth: AuthState = {
      user: testUser.user,
      role: testUser.user.role,
      isAuthenticated: true,
      loginTime: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(newAuth));
    setAuth(newAuth);
  }, []);

  const register = useCallback((userData: Omit<AuthUser, 'id'> & { password: string }): { success: boolean; error?: string } => {
    // Check if email already exists
    if (TEST_USERS[userData.email.toLowerCase().trim()]) {
      return { success: false, error: 'Cet email est d\u00e9j\u00e0 utilis\u00e9' };
    }

    const newUser: AuthUser = {
      ...userData,
      id: `${userData.role}-${Date.now()}`,
    };

    const newAuth: AuthState = {
      user: newUser,
      role: newUser.role,
      isAuthenticated: true,
      loginTime: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(newAuth));
    setAuth(newAuth);
    return { success: true };
  }, []);

  const logout = useCallback((): void => {
    localStorage.removeItem(STORAGE_KEY);
    setAuth({
      user: null,
      role: null,
      isAuthenticated: false,
      loginTime: null,
    });
  }, []);

  const getDashboardPath = useCallback((): string => {
    if (!auth.role) return '/';
    return getRedirectPath(auth.role);
  }, [auth.role]);

  return {
    ...auth,
    isLoading,
    login,
    quickLogin,
    register,
    logout,
    getDashboardPath,
  };
}

export { getRedirectPath };
