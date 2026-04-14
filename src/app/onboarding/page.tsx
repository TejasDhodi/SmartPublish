"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import Card from "@/components/ui/Card"
import { useAuth } from "@/lib/auth/auth-context"
import { onboardingSchema, ONBOARDING_STEPS, type OnboardingFormData } from "../../components/onboarding/schema"
import OnboardingBackground from "@/components/onboarding/OnboardingBackground"
import StepIndicator from "@/components/onboarding/StepIndicator"
import WelcomeStep from "@/components/onboarding/WelcomeStep"
import ProfileStep from "@/components/onboarding/ProfileStep"
import NicheStep from "@/components/onboarding/NicheStep"
import CompletionStep from "@/components/onboarding/CompletionStep"

export default function OnboardingPage() {
    const router = useRouter()
    const { user, onboarding, setOnboarding } = useAuth()
    const [step, setStep] = useState(0)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const { register, handleSubmit, setValue, watch, trigger, formState: { errors } } =
        useForm<OnboardingFormData>({
            resolver: zodResolver(onboardingSchema),
            defaultValues: { fullName: "", phoneNumber: "", niche: "", roles: "", goals: "" },
        })

    const selectedNiche = watch("niche")

    useEffect(() => {
        if (onboarding === true) router.replace("/dashboard")
    }, [onboarding, router])

    async function handleProfileNext() {
        const valid = await trigger(["fullName", "phoneNumber", "roles", "goals"])
        if (valid) setStep(2)
    }

    async function handleNicheNext() {
        const valid = await trigger(["niche"])
        if (valid) setStep(3)
    }

    async function onSubmit(data: OnboardingFormData) {
        if (!user) return
        setIsSubmitting(true)
        try {
            const res = await fetch("/api/user/onboard", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ userId: user.userId, email: user.email, ...data }),
            })
            if (!res.ok) {
                const body = await res.json().catch(() => ({}))
                throw new Error(body.error || "Something went wrong")
            }
            setOnboarding(true)
            router.replace("/dashboard")
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Failed to save profile")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="flex flex-col items-center justify-center p-4 min-h-screen">
            <OnboardingBackground />
            <div className="relative z-10 w-full max-w-2xl">
                <StepIndicator steps={ONBOARDING_STEPS} currentStep={step} />
                <Card padding="lg" className="animate-fade-in-scale">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        {step === 0 && (
                            <WelcomeStep onNext={() => setStep(1)} />
                        )}
                        {step === 1 && (
                            <ProfileStep
                                register={register}
                                errors={errors}
                                onBack={() => setStep(0)}
                                onNext={handleProfileNext}
                            />
                        )}
                        {step === 2 && (
                            <NicheStep
                                selectedNiche={selectedNiche}
                                onSelect={(id) => setValue("niche", id)}
                                error={errors.niche?.message}
                                onBack={() => setStep(1)}
                                onNext={handleNicheNext}
                            />
                        )}
                        {step === 3 && (
                            <CompletionStep
                                onBack={() => setStep(2)}
                                isSubmitting={isSubmitting}
                            />
                        )}
                    </form>
                </Card>
            </div>
        </div>
    )
}
