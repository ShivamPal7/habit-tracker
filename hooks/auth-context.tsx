import { supabase } from "@/lib/supabase";
import { useRouter } from "expo-router";
import { createContext, useContext, useEffect, useState } from "react";

type AuthContextType = {
    user: any | null;
    isLoadingUser: boolean;
    signUp: (email: string, password: string) => Promise<string | null>;
    signIn: (email: string, password: string) => Promise<string | null>;
    signOut: () => Promise<void>;
    verifyEmail: (email: string, token: string) => Promise<string | null>;
    resendOtp: (email: string) => Promise<string | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<any | null>(null);
    const [isLoadingUser, setIsLoadingUser] = useState<boolean>(true);

    const router = useRouter();

    useEffect(() => {
        const fetchUser = async () => {
            const user = await getUser();
            setUser(user);
        };

        fetchUser();
    }, []);

    const signUp = async (email: string, password: string) => {
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password
            })

            if (error) {
                console.error("Sign Up Error:", error.message);
                return error.message;
            }

            console.log("Sign Up Data:", data);
            router.push({
                pathname: "/verify-otp",
                params: {email}
            })
            return null
        } catch (error) {
            if (error instanceof Error) {
                console.error("Sign Up Error:", error.message);
                return error.message;
            }

            return "An unexpected error occurred during sign up.";
        }
    }

    const verifyEmail = async (email: string, token: string) => {
        try {
            const { data, error } = await supabase.auth.verifyOtp({
                email,
                token,
                type: "email"
            });

            if (error) {
                console.error("Email Verification Error:", error.message);
                return error.message;
            }

            console.log("Email Verification Data:", data);
            if (data.user) {
                setUser(data.user);
            }
            return null;
        } catch (error) {
            if (error instanceof Error) {
                console.error("Email Verification Error:", error.message);
                return error.message;
            }
            return "An unexpected error occurred during email verification.";
        }
    }
    
    const resendOtp = async (email: string) => {
        try {
            const { data, error } = await supabase.auth.resend({
                email,
                type: "signup"
            });
        
            if (error) {
                console.error("Resend OTP Error:", error.message);
                return error.message;
            }
            console.log("Resend OTP Data:", data);
            return null;
        } catch (error) {
            if (error instanceof Error) {
                console.error("Resend OTP Error:", error.message);
                return error.message;
            }
            return "An unexpected error occurred during OTP resend.";
        }
    }

    const signIn = async (email: string, password: string) => {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            })

            if (error) {
                console.error("Sign In Error:", error.message);
                return error.message;
            }

            console.log("Sign In Data:", data);
            if (data.user) {
                setUser(data.user);
            }

            return null
        } catch (error) {
            if (error instanceof Error) {
                console.error("Sign In Error:", error.message);
                return error.message;
            }

            return "An unexpected error occurred during sign in.";
        }
    }

    const getUser = async () => {
        try {
            const { data, error } = await supabase.auth.getUser();

            if (error) {
                console.error("Get User Error:", error.message);
                return null;
            }

            console.log("Current User:", data.user);
            return data.user;
        } catch (error) {
            if (error instanceof Error) {
                console.error("Get User Error:", error.message);
            }
            return null;
        } finally {
            setIsLoadingUser(false)
        }
    };

    const signOut = async () => {
        const { error } = await supabase.auth.signOut();
        if (error) {
            console.error("Sign Out Error:", error.message);
        } else {
            setUser(null);
            console.log("User signed out successfully.");
        }
    };

    return (
        <AuthContext.Provider value={{ signUp, signIn, verifyEmail, user, isLoadingUser, signOut, resendOtp }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}