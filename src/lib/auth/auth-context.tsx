"use client"

import React, { useEffect, useState, createContext, useContext } from "react"
import {
    getCurrentUser,
    signOut,
    signInWithRedirect,
    fetchAuthSession,
} from "aws-amplify/auth"
import { Hub } from "aws-amplify/utils"

import "@/lib/auth/amplify-config"
import LoadingSpinner from "@/components/auth/loading-spinner"

// ─── Types ────────────────────────────────────────────────────────────────────

type UserRole = "ADMIN" | "MANAGER" | "USER"

interface AuthUser {
    email: string
    userId: string
    groups: string[]
    role: UserRole
}

interface AuthContextType {
    user: AuthUser | null
    isLoading: boolean
    signOut: () => void
    getIdToken: () => Promise<string | null>
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AuthContext = createContext<AuthContextType | null>(null)

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider")
    }
    return context
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function deriveRole(groups: string[]): UserRole {
    if (groups.includes("Admin")) return "ADMIN"
    if (groups.includes("Manager")) return "MANAGER"
    return "USER"
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export default function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        checkUser()

        const unsubscribe = Hub.listen("auth", ({ payload }) => {
            switch (payload.event) {
                case "signedIn":
                    checkUser()
                    break
                case "signedOut":
                    setUser(null)
                    break
            }
        })

        return unsubscribe
    }, [])

    async function checkUser() {
        try {
            const currentUser = await getCurrentUser()
            const session = await fetchAuthSession()
            const idToken = session.tokens?.idToken

            if (!idToken) {
                // Session exists but no token — redirect to Managed Login
                await signInWithRedirect()
                return
            }

            // Extract user info from the JWT payload
            const payload = idToken.payload
            const email =
                (payload.email as string) ||
                currentUser.signInDetails?.loginId ||
                ""
            const userId = currentUser.userId
            const groups = (payload["cognito:groups"] as string[]) || []
            const role = deriveRole(groups)

            setUser({ email, userId, groups, role })
            setIsLoading(false)
        } catch {
            // Not authenticated — redirect to Cognito Managed Login
            try {
                await signInWithRedirect()
            } catch (redirectError) {
                console.error("Sign in redirect failed:", redirectError)
                setUser(null)
                setIsLoading(false)
            }
        }
    }

    async function handleSignOut() {
        try {
            // global: true revokes the refresh token on the Cognito server side
            // (signs out from all devices, not just this browser session)
            // After this, the Hub "signedOut" event fires → setUser(null)
            // → isLoading/!user gate triggers → checkUser() → signInWithRedirect()
            // which sends the user back to the Managed Login page automatically
            await signOut({ global: true })
        } catch (error) {
            console.error("Error signing out:", error)
            // Force local cleanup even if the server call fails
            setUser(null)
        }
    }

    async function getIdToken(): Promise<string | null> {
        try {
            const session = await fetchAuthSession({ forceRefresh: false })
            return session.tokens?.idToken?.toString() || null
        } catch {
            return null
        }
    }

    // Show a loading/authenticating screen while resolving auth state
    // This also acts as the gate — unauthenticated users never see the app
    if (isLoading || !user) {
        return (
            <LoadingSpinner />
        )
    }

    return (
        <AuthContext.Provider value={{ user, isLoading, signOut: handleSignOut, getIdToken }}>
            {children}
        </AuthContext.Provider>
    )
}