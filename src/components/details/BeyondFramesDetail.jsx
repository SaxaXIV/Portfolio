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
    <div className="space-y-8">
      {/* Craft Philosophy Essay */}
      <div className="rounded-xl border border-[#B89A55]/60 bg-gradient-to-br from-[#18150D] to-[#111111] p-6">
        <div className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
          <Sparkles className="h-4 w-4" />
          <span>From Frame Timing to Digital Interaction</span>
        </div>
        <p className="font-serif text-xl italic leading-relaxed text-[#F5F5F5] sm:text-2xl">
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
            className={`rounded border px-3 py-1.5 font-mono text-xs transition ${
              activeCategory === cat
                ? 'border-[#F5C400] bg-[#F5C400] font-semibold text-[#080808]'
                : 'border-[#303030] bg-[#111111] text-[#A0A0A0] hover:border-[#B89A55]'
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
            className="flex flex-col justify-between rounded-lg border border-[#303030] bg-[#111111] p-5"
          >
            <div>
              <div className="mb-4 flex items-center justify-between border-b border-[#303030] pb-3 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-[#F5C400]">
                  <Clapperboard className="h-3.5 w-3.5" />
                  REEL 0{idx + 1}
                </span>
                <span className="text-[#B89A55]">{item.medium}</span>
              </div>
              <h4 className="font-display text-xl font-bold text-[#F5F5F5]">{item.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">{item.summary}</p>
            </div>
            <div className="mt-4 pt-3">
              <span className="inline-block rounded border border-[#303030] bg-[#191919] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FFE082]">
                {item.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
