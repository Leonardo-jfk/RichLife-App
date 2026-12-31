import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { supabase } from '../library/supabase';
import { Session, User } from '@supabase/supabase-js';

WebBrowser.maybeCompleteAuthSession();

interface AuthContextType {
  session: Session | null;
  user: User | null;
  isLoading: boolean;
  signUp: (email: string, password: string) => Promise<{ error: any | null }>;
  signIn: (email: string, password: string) => Promise<{ error: any | null }>;
  signInWithGoogle: () => Promise<{ error: any | null; cancelled?: boolean }>;
  signOut: () => Promise<void>;
  deleteAccount: () => Promise<{ error: any | null }>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // const [session, setSession] = useState<Session null |>(null);
  // const [user, setUser] = useState<User null |>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event: string, newSession: Session | null) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string) => {
    const { error } = await supabase.auth.signUp({ email, password });
    return { error };
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error };
  };

  const signInWithGoogle = async () => {
    try {
      const redirectTo = Linking.createURL('auth/callback');
      console.log('REDIRECT TO:', redirectTo);

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo,
          skipBrowserRedirect: true,
        },
      });

      if (error || !data?.url) {
        console.log('OAUTH ERROR:', error);
        return { error: error ?? new Error('No se pudo iniciar Google OAuth') };
      }

      console.log('OAUTH URL:', data.url);

      const res = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
      console.log('BROWSER RESULT:', res.type);

      if (res.type !== 'success' || !res.url) {
        return { error: null, cancelled: true };
      }

      const parsed = Linking.parse(res.url);
      const code = parsed.queryParams?.code as string | undefined;

      if (code) {
        const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
        return { error: exchangeError };
      }

      // Fallback si Supabase renvoie les tokens dans le hash (#access_token=...)
      const hashPart = res.url.split('#')[1];
      if (hashPart) {
        const hashParams = new URLSearchParams(hashPart);
        const access_token = hashParams.get('access_token');
        const refresh_token = hashParams.get('refresh_token');
        if (access_token && refresh_token) {
          const { error: sessionError } = await supabase.auth.setSession({
            access_token,
            refresh_token,
          });
          return { error: sessionError };
        }
      }

      return { error: new Error('No se recibió sesión desde Google') };
    } catch (err) {
      return { error: err };
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  const deleteAccount = async () => {
    try {
      if (user) {
        await Promise.all([
          supabase.from('transactions').delete().eq('user_id', user.id),
          supabase.from('dreams').delete().eq('user_id', user.id),
          supabase.from('goals').delete().eq('user_id', user.id),
          supabase.from('credits').delete().eq('user_id', user.id),
          supabase.from('profiles').delete().eq('id', user.id),
        ]);
        const { error: rpcError } = await supabase.rpc('delete_user_account');
        if (rpcError) {
          await supabase.auth.signOut();
          await AsyncStorage.clear();
          return { error: null };
        }
      }
      await supabase.auth.signOut();
      await AsyncStorage.clear();
      return { error: null };
    } catch (err) {
      return { error: err };
    }
  };

return (
    <AuthContext.Provider
      value={{
        session,
        user,
        isLoading,
        signUp,
        signIn,
        signInWithGoogle,
        signOut,
        deleteAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
