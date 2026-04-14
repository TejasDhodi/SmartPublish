import { UseFormRegister, FieldErrors } from "react-hook-form"
import Input from "@/components/ui/Input"
import Textarea from "@/components/ui/Textarea"
import StepNav from "./StepNav"
import { type OnboardingFormData } from "./schema"

interface ProfileStepProps {
    register: UseFormRegister<OnboardingFormData>
    errors: FieldErrors<OnboardingFormData>
    onBack: () => void
    onNext: () => void
}

export default function ProfileStep({
    register,
    errors,
    onBack,
    onNext,
}: ProfileStepProps) {
    return (
        <div>
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-2">Tell us about yourself</h2>
                <p className="text-sm text-[var(--text-secondary)]">
                    This helps the AI personalise content for you
                </p>
            </div>

            <div className="flex flex-col gap-4">
                <Input
                    label="Full Name *"
                    placeholder="e.g. Alex Johnson"
                    error={errors.fullName?.message}
                    {...register("fullName")}
                />
                <Input
                    label="Phone Number"
                    placeholder="e.g. +1 555 000 1234"
                    error={errors.phoneNumber?.message}
                    {...register("phoneNumber")}
                />
                <Input
                    label="Your Role *"
                    placeholder="e.g. Founder, Marketing Lead, Content Creator"
                    error={errors.roles?.message}
                    {...register("roles")}
                />
                <Textarea
                    label="Your Goals *"
                    rows={3}
                    placeholder="e.g. Generate 3 blog posts a week, grow my newsletter to 1,000 subscribers"
                    error={errors.goals?.message}
                    {...register("goals")}
                />
            </div>

            <StepNav onBack={onBack} onNext={onNext} />
        </div>
    )
}
