export function GradientBlobs({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Orange blob */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-blob" />
      {/* Purple blob */}
      <div className="absolute top-1/2 -left-40 w-80 h-80 bg-secondary/30 rounded-full blur-3xl animate-blob animation-delay-2000" />
      {/* Pink/Magenta accent blob */}
      <div className="absolute -bottom-20 right-1/3 w-72 h-72 bg-accent/25 rounded-full blur-3xl animate-blob animation-delay-4000" />
    </div>
  )
}
