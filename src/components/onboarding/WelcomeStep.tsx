import { Sparkles, ArrowRight } from "lucide-react"
import Button from "@/components/ui/Button"

interface WelcomeStepProps {
    onNext: () => void
}

export default function WelcomeStep({ onNext }: WelcomeStepProps) {
    return (
        <div className="text-center py-8">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 [background:var(--gradient-primary)]">
                <Sparkles size={40} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold mb-3 gradient-text">
                Welcome to SmartPublish
            </h1>
            <p className="text-lg mb-2 max-w-md mx-auto text-[var(--text-secondary)]">
                Write once, distribute everywhere.
            </p>
            <p className="text-sm max-w-md mx-auto mb-8 text-[var(--text-muted)]">
                Let AI help you create stunning blog content and automatically send it
                to your audience via email — all from one platform. Take 60 seconds to
                set up your profile.
            </p>
            <Button
                size="lg"
                type="button"
                onClick={onNext}
                icon={<ArrowRight size={18} />}
            >
                Get Started
            </Button>
        </div>
    )
}
