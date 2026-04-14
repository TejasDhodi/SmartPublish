import { niches } from "./schema"
import NicheCard from "./NicheCard"
import StepNav from "./StepNav"

interface NicheStepProps {
    selectedNiche: string
    onSelect: (id: string) => void
    error?: string
    onBack: () => void
    onNext: () => void
}

export default function NicheStep({
    selectedNiche,
    onSelect,
    error,
    onBack,
    onNext,
}: NicheStepProps) {
    return (
        <div>
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-2">What&apos;s your niche?</h2>
                <p className="text-sm text-[var(--text-secondary)]">
                    This helps our AI create tailored content for your audience
                </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {niches.map((niche) => (
                    <NicheCard
                        key={niche.id}
                        niche={niche}
                        selected={selectedNiche === niche.id}
                        onSelect={onSelect}
                    />
                ))}
            </div>

            {error && (
                <p className="text-xs mt-3 text-center text-[var(--accent-red)]">
                    {error}
                </p>
            )}

            <StepNav
                onBack={onBack}
                onNext={onNext}
                nextDisabled={!selectedNiche}
            />
        </div>
    )
}
