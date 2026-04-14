import { z } from "zod"
import {
    Laptop, Heart, Briefcase, BookOpen, Utensils,
    Palette, DollarSign, Dumbbell, Globe, Zap,
} from "lucide-react"

export const onboardingSchema = z.object({
    fullName: z.string().min(2, "Full name must be at least 2 characters"),
    phoneNumber: z
        .string()
        .optional()
        .refine(
            (val) => !val || /^\+?[\d\s\-().]{7,20}$/.test(val),
            "Enter a valid phone number"
        ),
    niche: z.string().min(1, "Please select a niche"),
    roles: z.string().min(2, "Please enter your role (e.g. Founder, Marketing Lead)"),
    goals: z.string().min(10, "Please describe your goals (at least 10 characters)"),
})

export type OnboardingFormData = z.infer<typeof onboardingSchema>

export const niches = [
    { id: "Tech",             label: "Technology",      icon: Laptop     },
    { id: "Health & Wellness",label: "Health & Wellness",icon: Heart      },
    { id: "Business",         label: "Business",        icon: Briefcase  },
    { id: "Education",        label: "Education",       icon: BookOpen   },
    { id: "Food & Recipes",   label: "Food & Recipes",  icon: Utensils   },
    { id: "Design & Creative",label: "Design & Creative",icon: Palette   },
    { id: "Finance",          label: "Finance",         icon: DollarSign },
    { id: "Fitness",          label: "Fitness",         icon: Dumbbell   },
    { id: "Travel",           label: "Travel",          icon: Globe      },
    { id: "Productivity",     label: "Productivity",    icon: Zap        },
] as const

export type NicheOption = (typeof niches)[number]

export const ONBOARDING_STEPS = [
    { label: "Welcome" },
    { label: "Your Profile" },
    { label: "Your Niche" },
    { label: "Ready" },
] as const
