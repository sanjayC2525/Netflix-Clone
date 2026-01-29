import { heroContent } from '../data/content';

export function HeroBanner() {
  return (
    <div className="relative h-[80vh] min-h-[500px] w-full overflow-hidden">
      {/* Background with gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, #1a1a2e 0%, #16213e 30%, #0f3460 60%, #e94560 100%)`,
        }}
      >
        {/* Animated particles/stars effect */}
        <div className="absolute inset-0 opacity-30">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Vignette overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center px-4 md:px-12 max-w-3xl">
        {/* Netflix Original Badge */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-red-600 font-bold text-xl tracking-widest">N</span>
          <span className="text-zinc-300 text-sm tracking-widest uppercase">Series</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight">
          {heroContent.title}
        </h1>

        {/* Meta Info */}
        <div className="flex items-center gap-3 mb-4 text-sm">
          <span className="text-green-500 font-semibold">{heroContent.match}% Match</span>
          <span className="text-zinc-300">{heroContent.year}</span>
          <span className="border border-zinc-500 px-2 py-0.5 text-zinc-300">{heroContent.rating}</span>
          <span className="text-zinc-300">{heroContent.duration}</span>
          <span className="border border-zinc-500 px-2 py-0.5 text-zinc-300 text-xs">HD</span>
        </div>

        {/* Description */}
        <p className="text-zinc-200 text-base md:text-lg mb-6 max-w-xl leading-relaxed">
          {heroContent.description}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white text-black font-semibold px-6 md:px-8 py-2 md:py-3 rounded hover:bg-white/80 transition-colors">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            <span>Play</span>
          </button>
          <button className="flex items-center gap-2 bg-zinc-500/70 text-white font-semibold px-6 md:px-8 py-2 md:py-3 rounded hover:bg-zinc-500/50 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
            <span>More Info</span>
          </button>
        </div>

        {/* Age Rating */}
        <div className="absolute right-4 md:right-12 bottom-32 flex items-center">
          <div className="border-l-2 border-zinc-400 pl-3 py-1 bg-zinc-800/50">
            <span className="text-white text-sm">{heroContent.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
