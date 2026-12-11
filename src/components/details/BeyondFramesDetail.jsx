import { useState } from 'react';
import { Clapperboard, Sparkles } from 'lucide-react';

export default function BeyondFramesDetail({ card }) {
  const { categories, craftEssay, projects } = card.detail;
  const [activeCategory, setActiveCategory] = useState('All');

  const visibleProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter(
          (p) => p.category === activeCategory || p.medium === activeCategory
        );

  return (
    <div className="space-y-8 text-[#030303]">
      {/* Craft Philosophy Essay */}
      <div className="border border-black/15 bg-[#F2EBDE] p-6 text-[#030303]">
        <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#90211D]">
          <Sparkles className="h-4 w-4" />
          <span>From Frame Timing to Digital Interaction</span>
        </div>
        <p className="font-serif text-xl italic leading-relaxed text-[#030303] sm:text-2xl">
          “{craftEssay}”
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter animation projects">
        {['All', ...categories].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`border px-3 py-1.5 font-mono text-xs transition ${
              activeCategory === cat
                ? 'border-[#030303] bg-[#030303] font-semibold text-[#FFFFFF]'
                : 'border-black/15 bg-[#FFFFFF] text-[#4A4A4A] hover:border-black'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cinematic Gallery Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {visibleProjects.map((item, idx) => (
          <div
            key={item.title}
            className="flex flex-col justify-between border border-black/15 bg-[#FFFFFF] p-5"
          >
            <div>
              <div className="mb-4 flex items-center justify-between border-b border-black/10 pb-3 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-[#90211D]">
                  <Clapperboard className="h-3.5 w-3.5" />
                  REEL 0{idx + 1}
                </span>
                <span className="text-[#6B4E00]">{item.medium}</span>
              </div>
              <h4 className="font-serif text-2xl font-normal text-[#030303]">{item.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">{item.summary}</p>
            </div>
            <div className="mt-4 pt-3">
              <span className="inline-block border border-black/15 bg-[#F7F6F2] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#030303]">
                {item.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
