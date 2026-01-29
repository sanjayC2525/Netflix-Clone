import { useState } from 'react';
import { ContentItem } from '../data/content';
import { cn } from '../utils/cn';

interface ContentCardProps {
  item: ContentItem;
  index: number;
}

export function ContentCard({ item, index }: ContentCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative flex-shrink-0 w-[200px] md:w-[240px] group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Base Card */}
      <div
        className={cn(
          "relative rounded-md overflow-hidden transition-all duration-300 ease-out cursor-pointer",
          isHovered ? "scale-150 z-50 shadow-2xl shadow-black/50" : "scale-100 z-10"
        )}
        style={{
          transformOrigin: index === 0 ? 'left center' : index >= 6 ? 'right center' : 'center center',
        }}
      >
        {/* Thumbnail with gradient */}
        <div
          className="aspect-video w-full flex items-center justify-center"
          style={{ background: item.gradient }}
        >
          <span className="text-white/80 text-lg font-bold text-center px-4 drop-shadow-lg">
            {item.title}
          </span>
        </div>

        {/* Expanded Info (visible on hover) */}
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 bg-zinc-900 p-3 transform transition-all duration-300",
            isHovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
          )}
        >
          {/* Action Buttons */}
          <div className="flex items-center gap-2 mb-3">
            <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-white/90 transition-colors">
              <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
            <button className="w-8 h-8 rounded-full border-2 border-zinc-400 flex items-center justify-center hover:border-white transition-colors">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M12 4v16m8-8H4" />
              </svg>
            </button>
            <button className="w-8 h-8 rounded-full border-2 border-zinc-400 flex items-center justify-center hover:border-white transition-colors">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
              </svg>
            </button>
            <button className="w-8 h-8 rounded-full border-2 border-zinc-400 flex items-center justify-center hover:border-white transition-colors ml-auto">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Meta Info */}
          <div className="flex items-center gap-2 text-xs mb-2">
            <span className="text-green-500 font-semibold">{item.match}% Match</span>
            <span className="border border-zinc-500 px-1 text-zinc-400">{item.rating}</span>
            <span className="text-zinc-400">{item.duration}</span>
          </div>

          {/* Genres */}
          <div className="flex items-center gap-1 text-xs text-zinc-300">
            <span>Action</span>
            <span className="text-zinc-600">•</span>
            <span>Thriller</span>
            <span className="text-zinc-600">•</span>
            <span>Drama</span>
          </div>
        </div>
      </div>
    </div>
  );
}
