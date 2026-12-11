import { useState } from 'react';
import { Gamepad2, Guitar, Sparkles, Trophy } from 'lucide-react';
import { getMediaAsset } from '../../data/assets';

const SUBCARD_ICONS = {
  guitar: Guitar,
  gaming: Gamepad2,
  sports: Trophy,
  'anime-marvel': Sparkles,
};

export default function HobbiesDetail({ card }) {
  const { subcards } = card.detail;
  const [selectedId, setSelectedId] = useState(subcards[0].id);

  const activeItem = subcards.find((item) => item.id === selectedId) || subcards[0];
  const activeAsset = getMediaAsset(activeItem.imageFile);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#303030] pb-4">
        <p className="text-sm text-[#A0A0A0]">
          Select an inventory subcard to inspect hobbies and creative fuel outside the IDE.
        </p>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B89A55]">
          4 / 4 Passive Traits
        </span>
      </div>

      {/* Four Interactive Subcards with Real Photos */}
      <div className="grid gap-4 sm:grid-cols-2">
        {subcards.map((item) => {
          const Icon = SUBCARD_ICONS[item.id] || Sparkles;
          const isSelected = item.id === selectedId;
          const asset = getMediaAsset(item.imageFile);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              aria-pressed={isSelected}
              className={`group overflow-hidden rounded-lg border text-left transition ${
                isSelected
                  ? 'border-[#F5C400] bg-[#181409] shadow-[0_0_24px_rgba(245,196,0,0.14)]'
                  : 'border-[#303030] bg-[#111111] hover:border-[#B89A55]'
              }`}
            >
              {asset.isReal && asset.src && (
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#2A2A2A] bg-[#080808]">
                  <img
                    src={asset.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="p-4 sm:p-5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B89A55]">
                    {item.slot}
                  </span>
                  <Icon className={`h-4 w-4 ${isSelected ? 'text-[#F5C400]' : 'text-[#A0A0A0]'}`} />
                </div>
                <h4 className="font-display text-lg font-bold text-[#F5F5F5]">{item.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A0A0A0]">{item.description}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Equipped Lore Summary */}
      <div className="flex flex-col gap-4 rounded-lg border border-[#303030] bg-[#111111] p-4 sm:flex-row sm:items-center">
        {activeAsset.isReal && activeAsset.src && (
          <img
            src={activeAsset.src}
            alt={activeItem.title}
            className="h-20 w-28 shrink-0 rounded border border-[#303030] object-cover"
          />
        )}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5C400]">
            Equipped Trait // {activeItem.title}
          </p>
          <p className="mt-1 font-serif text-lg italic text-[#FFE082]">{activeItem.description}</p>
        </div>
      </div>
    </div>
  );
}
