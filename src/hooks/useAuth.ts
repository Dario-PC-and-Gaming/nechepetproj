import { useEffect, useState } from 'react'
import { User, Session, AuthError } from '@supabase/supabase-js'
import { supabase } from '@/supabase/client'

interface AuthState {
  user: User | null
  session: Session | null
  loading: boolean
}

interface AuthMethods {
  signInWithPassword: (email: string, password: string) => Promise<{ error: AuthError | null }>
  signUp: (email: string, password: string) => Promise<{ error: AuthError | null }>
  signOut: () => Promise<{ error: AuthError | null }>
  verifyEmailOtp: (email: string, token: string, type: 'signup' | 'email_change') => Promise<{ error: AuthError | null }>
  verifyPhoneOtp: (phone: string, token: string, type: 'sms' | 'phone_change') => Promise<{ error: AuthError | null }>
  resendOtp: (email: string, type: 'signup' | 'email_change') => Promise<{ error: AuthError | null }>
}

export type AuthContextType = AuthState & AuthMethods

export const useAuthHook = (): AuthContextType => {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setSession(session)
      setUser(session?.user ?? null)
      setLoading(false)
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session)
        setUser(session?.user ?? null)
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const signInWithPassword = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      return { error }
    } catch (error) {
      return { error: error as AuthError }
    }
  }

  const signUp = async (email: string, password: string) => {
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      })
      return { error }
    } catch (error) {
      return { error: error as AuthError }
    }
  }

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut()
      return { error }
    } catch (error) {
      return { error: error as AuthError }
    }
  }

  const verifyEmailOtp = async (
    email: string, 
    token: string, 
    type: 'signup' | 'email_change'
  ) => {
    try {
      const { error } = await supabase.auth.verifyOtp({
        email,
        token,
        type,
      })
      return { error }
    } catch (error) {
      return { error: error as AuthError }
    }
  }

  const verifyPhoneOtp = async (
    phone: string, 
    token: string, 
    type: 'sms' | 'phone_change'
  ) => {
    try {
      const { error } = await supabase.auth.verifyOtp({
        phone,
        token,
        type,
      })
      return { error }
    } catch (error) {
      return { error: error as AuthError }
    }
  }

  const resendOtp = async (email: string, type: 'signup' | 'email_change') => {
    try {
      const { error } = await supabase.auth.resend({
        type,
        email,
      })
      return { error }
    } catch (error) {
      return { error: error as AuthError }
    }
  }

  return {
    user,
    session,
    loading,
    signInWithPassword,
    signUp,
    signOut,
    verifyEmailOtp,
    verifyPhoneOtp,
    resendOtp,
  }
}
