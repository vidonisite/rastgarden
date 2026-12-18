import { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../lib/supabaseClient';
const AuthContext = createContext();

function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [session, setSession] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function getSession() {
            

            try {
                const { data, error } = await supabase.auth.getSession();
                if (error) {
                    console.log(error)
                }
                else if (data.session) {
                    setSession(data.session);
                    setUser(data.session.user);
                }
            } catch (error) {
                console.log(error)
            } finally {
                setLoading(false);
            }

        }

        getSession();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
            setSession(session);
            setUser(session?.user ?? null);
        });

        return function cleanUp() {
            subscription.unsubscribe();
        }
        
    }, [])



    return <AuthContext.Provider value={{ user, session, loading }}>
        {children}
    </AuthContext.Provider>
}

export function useAuth() {
    return useContext(AuthContext);
}

export default AuthProvider;