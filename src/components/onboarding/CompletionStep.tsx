import { Rocket } from "lucide-react"
import StepNav from "./StepNav"

interface CompletionStepProps {
    onBack: () => void
    isSubmitting: boolean
}

export default function CompletionStep({ onBack, isSubmitting }: CompletionStepProps) {
    return (
        <div className="text-center py-8">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 [background:rgba(16,185,129,0.15)]">
                <Rocket size={40} className="text-[var(--accent-green)]" />
            </div>
            <h2 className="text-2xl font-bold mb-3">You&apos;re all set!</h2>
            <p className="text-sm max-w-sm mx-auto mb-8 text-[var(--text-secondary)]">
                Your workspace is ready. Create AI-powered blog posts, manage your
                audience, and schedule email distributions — all from your dashboard.
            </p>
            <StepNav
                centered
                onBack={onBack}
                nextLabel={isSubmitting ? "Saving…" : "Go to Dashboard"}
                nextType="submit"
                nextSize="lg"
                loading={isSubmitting}
            />
        </div>
    )
}
