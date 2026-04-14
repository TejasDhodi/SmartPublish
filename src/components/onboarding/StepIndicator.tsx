import { CheckCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface StepConfig {
    label: string
}

interface StepIndicatorProps {
    steps: readonly StepConfig[]
    currentStep: number
}

export default function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
    return (
        <div className="flex items-center justify-center gap-3 mb-10">
            {steps.map((s, i) => (
                <div key={s.label} className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <div
                            className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300",
                                i <= currentStep ? "step-active" : "step-inactive"
                            )}
                        >
                            {i < currentStep ? <CheckCircle size={16} /> : i + 1}
                        </div>
                        <span
                            className={cn(
                                "text-sm font-medium hidden sm:block",
                                i <= currentStep
                                    ? "text-[var(--text-primary)]"
                                    : "text-[var(--text-muted)]"
                            )}
                        >
                            {s.label}
                        </span>
                    </div>
                    {i < steps.length - 1 && (
                        <div
                            className={cn(
                                "w-10 h-0.5 rounded transition-all duration-300",
                                i < currentStep
                                    ? "step-connector-active"
                                    : "step-connector-inactive"
                            )}
                        />
                    )}
                </div>
            ))}
        </div>
    )
}
