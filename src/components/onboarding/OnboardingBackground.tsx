export default function OnboardingBackground() {
    return (
        <div
            className="fixed inset-0 pointer-events-none overflow-hidden"
            aria-hidden="true"
        >
            <div className="absolute top-20 right-20 w-72 h-72 rounded-full animate-float bg-blob-purple" />
            <div className="absolute bottom-20 left-20 w-72 h-72 rounded-full bg-blob-blue" />
        </div>
    )
}
