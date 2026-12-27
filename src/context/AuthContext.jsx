import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    const loadUser = async (currentSession) => {
      setSession(currentSession);

      if (currentSession?.user?.id) {
        const { data } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", currentSession.user.id)
          .single();

        setProfile(data || null);
      } else {
        setProfile(null);
      }

      setLoading(false);
    };

    // INITIAL SESSION
    supabase.auth.getSession().then(({ data: { session } }) => {
      loadUser(session);
    });

    // AUTH CHANGES
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      loadUser(session);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setProfile(null);
  };

  const value = useMemo(
    () => ({
      session,
      profile,
      loading,
      signOut,
      isConfigured: isSupabaseConfigured,
      isAuthenticated: !!session,
      isAdmin: profile?.role === "admin",
    }),
    [session, profile, loading]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}