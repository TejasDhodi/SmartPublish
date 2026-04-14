import { ArrowLeft, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import Button from "@/components/ui/Button"

interface StepNavProps {
    onBack: () => void
    onNext?: () => void
    nextLabel?: string
    nextDisabled?: boolean
    nextType?: "button" | "submit"
    nextSize?: "sm" | "md" | "lg"
    loading?: boolean
    centered?: boolean
}

export default function StepNav({
    onBack,
    onNext,
    nextLabel = "Continue",
    nextDisabled = false,
    nextType = "button",
    nextSize = "md",
    loading = false,
    centered = false,
}: StepNavProps) {
    return (
        <div
            className={cn(
                "flex mt-8 gap-3",
                centered
                    ? "flex-col sm:flex-row items-center justify-center"
                    : "justify-between"
            )}
        >
            <Button
                variant="ghost"
                type="button"
                onClick={onBack}
                icon={<ArrowLeft size={16} />}
            >
                Back
            </Button>
            <Button
                type={nextType}
                size={nextSize}
                onClick={onNext}
                disabled={nextDisabled}
                loading={loading}
                icon={!loading ? <ArrowRight size={nextSize === "lg" ? 18 : 16} /> : undefined}
            >
                {nextLabel}
            </Button>
        </div>
    )
}
