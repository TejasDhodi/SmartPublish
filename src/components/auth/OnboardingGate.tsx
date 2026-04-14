"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth/auth-context"

export default function OnboardingGate({
    children,
}: {
    children: React.ReactNode
}) {
    const { onboarding } = useAuth()
    const router = useRouter()

    useEffect(() => {
        if (onboarding === false) {
            router.replace("/onboarding")
        }
    }, [onboarding, router])

    // Don't render the protected app until we know the user is onboarded
    if (!onboarding) return null

    return <>{children}</>
}
