import { useState } from 'react';
import {
  Cloud,
  Code2,
  Cpu,
  Database,
  Layout,
  Palette,
  Rocket,
  Server,
} from 'lucide-react';

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Server,
  database: Database,
  deployment: Cloud,
  design: Palette,
  programming: Cpu,
};

export default function TechArsenalDetail({ card }) {
  const { intro, categories } = card.detail;
  const [selectedCat, setSelectedCat] = useState('all');

  const visibleCategories =
    selectedCat === 'all' ? categories : categories.filter((cat) => cat.id === selectedCat);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-[#303030] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm text-[#A0A0A0]">{intro}</p>
        <div className="inline-flex items-center gap-2 self-start rounded border border-[#303030] bg-[#111111] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F5C400]">
          <Rocket className="h-3.5 w-3.5" />
          <span>6 Equipped Slots</span>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter technical skill slots">
        <button
          type="button"
          onClick={() => setSelectedCat('all')}
          className={`rounded border px-3 py-1 font-mono text-xs transition ${
            selectedCat === 'all'
              ? 'border-[#F5C400] bg-[#F5C400] font-semibold text-[#080808]'
              : 'border-[#303030] bg-[#111111] text-[#A0A0A0] hover:border-[#B89A55]'
          }`}
        >
          All Slots
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCat(cat.id)}
            className={`rounded border px-3 py-1 font-mono text-xs transition ${
              selectedCat === cat.id
                ? 'border-[#F5C400] bg-[#F5C400] font-semibold text-[#080808]'
                : 'border-[#303030] bg-[#111111] text-[#A0A0A0] hover:border-[#B89A55]'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* RPG Inventory Slots (no fabricated percentage bars) */}
      <div className="grid gap-4 md:grid-cols-2">
        {visibleCategories.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.id] || Code2;
          return (
            <div
              key={cat.id}
              className="rounded-lg border border-[#303030] bg-[#111111] p-5 transition hover:border-[#B89A55]"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[#303030] pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded border border-[#B89A55]/60 bg-[#191919] text-[#F5C400]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B89A55]">
                      {cat.slot}
                    </p>
                    <h4 className="font-display text-base font-bold text-[#F5F5F5]">
                      {cat.name}
                    </h4>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-[#A0A0A0]">
                  {cat.items.length} {cat.items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.items.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded border border-[#303030] bg-[#191919] px-3 py-1.5 font-mono text-xs text-[#F5F5F5]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F5C400]" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
