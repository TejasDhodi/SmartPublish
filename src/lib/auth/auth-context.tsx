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
    onboarding: boolean | null
    setOnboarding: (value: boolean) => void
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
    const [onboarding, setOnboarding] = useState<boolean | null>(null)

    useEffect(() => {
        checkUser()

        const unsubscribe = Hub.listen("auth", ({ payload }) => {
            switch (payload.event) {
                case "signedIn":
                    checkUser()
                    break
                case "signedOut":
                    setUser(null)
                    setOnboarding(null)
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
                await signInWithRedirect()
                return
            }

            const payload = idToken.payload
            const email =
                (payload.email as string) ||
                currentUser.signInDetails?.loginId ||
                ""
            const userId = currentUser.userId
            const groups = (payload["cognito:groups"] as string[]) || []
            const role = deriveRole(groups)

            setUser({ email, userId, groups, role })

            // Fetch onboarding status from DynamoDB via API route
            const res = await fetch(`/api/user/status?userId=${userId}`)
            if (res.ok) {
                const data = await res.json()
                setOnboarding(data.onboarding === true)
            } else {
                // Treat a failed status check as not-onboarded to be safe
                setOnboarding(false)
            }

            setIsLoading(false)
        } catch {
            try {
                await signInWithRedirect()
            } catch (redirectError) {
                console.error("Sign in redirect failed:", redirectError)
                setUser(null)
                setOnboarding(null)
                setIsLoading(false)
            }
        }
    }

    async function handleSignOut() {
        try {
            await signOut({ global: true })
        } catch (error) {
            console.error("Error signing out:", error)
            setUser(null)
            setOnboarding(null)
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

    // Hold the gate open until auth AND onboarding status are both resolved
    if (isLoading || !user || onboarding === null) {
        return <LoadingSpinner />
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoading,
                onboarding,
                setOnboarding,
                signOut: handleSignOut,
                getIdToken,
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}
