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
    <div className="space-y-6 text-[#030303]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/15 pb-4">
        <p className="text-sm text-[#4A4A4A]">
          Select an inventory subcard to inspect hobbies and creative fuel outside the IDE.
        </p>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#8A6800]">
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
              className={`group overflow-hidden border text-left transition ${
                isSelected
                  ? 'border-[#C99A00] bg-[#FFFDF5] shadow-md'
                  : 'border-black/15 bg-[#FFFFFF] hover:border-black'
              }`}
            >
              {asset.isReal && asset.src && (
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-black/10 bg-[#EFEEEB]">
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
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B4E00]">
                    {item.slot}
                  </span>
                  <Icon className={`h-4 w-4 ${isSelected ? 'text-[#8A6800]' : 'text-[#666666]'}`} />
                </div>
                <h4 className="font-serif text-xl font-normal text-[#030303]">{item.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A4A4A]">{item.description}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Equipped Lore Summary */}
      <div className="flex flex-col gap-4 border border-black/15 bg-[#F7F6F2] p-4 sm:flex-row sm:items-center">
        {activeAsset.isReal && activeAsset.src && (
          <img
            src={activeAsset.src}
            alt={activeItem.title}
            className="h-20 w-28 shrink-0 border border-black/15 object-cover"
          />
        )}
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8A6800]">
            Equipped Trait // {activeItem.title}
          </p>
          <p className="mt-1 font-serif text-lg italic text-[#030303]">{activeItem.description}</p>
        </div>
      </div>
    </div>
  );
}
