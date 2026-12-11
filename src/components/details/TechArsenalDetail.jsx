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
  ShieldCheck,
  Wrench,
} from 'lucide-react';

const CATEGORY_ICONS = {
  qa: ShieldCheck,
  'qa-tools': Wrench,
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
      <div className="flex flex-col gap-4 border-b border-black/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm text-[#4A4A4A]">{intro}</p>
        <div className="inline-flex items-center gap-2 self-start border border-black/15 bg-[#F7F6F2] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#2B5164]">
          <Rocket className="h-3.5 w-3.5" />
          <span>{categories.length} Equipped Slots</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter technical skill slots">
        <button
          type="button"
          onClick={() => setSelectedCat('all')}
          className={`border px-3 py-1 font-mono text-xs transition ${
            selectedCat === 'all'
              ? 'border-[#030303] bg-[#030303] font-semibold text-white'
              : 'border-black/15 bg-white text-[#4A4A4A] hover:border-[#030303]'
          }`}
        >
          All Slots
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCat(cat.id)}
            className={`border px-3 py-1 font-mono text-xs transition ${
              selectedCat === cat.id
                ? 'border-[#030303] bg-[#030303] font-semibold text-white'
                : 'border-black/15 bg-white text-[#4A4A4A] hover:border-[#030303]'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {visibleCategories.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.id] || Code2;
          return (
            <div
              key={cat.id}
              className="border border-black/10 bg-[#F7F6F2] p-5 transition hover:border-black/30"
            >
              <div className="mb-4 flex items-center justify-between border-b border-black/10 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center border border-[#2B5164]/30 bg-white text-[#2B5164]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#717171]">
                      {cat.slot}
                    </p>
                    <h4 className="font-serif text-xl text-[#030303]">{cat.name}</h4>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-[#717171]">
                  {cat.items.length} {cat.items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.items.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 border border-black/10 bg-white px-3 py-1.5 font-mono text-xs text-[#030303]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C99A00]" />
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
