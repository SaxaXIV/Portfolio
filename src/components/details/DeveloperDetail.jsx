import { Award, Code2, Layers, Sparkles, Users } from 'lucide-react';
import { getMediaAsset } from '../../data/assets';

const COMPETENCY_ICONS = [Code2, Layers, Users, Sparkles];

export default function DeveloperDetail({ card }) {
  const { detail } = card;
  const portrait = getMediaAsset('profile1.jpg');

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-12 md:items-start">
        <div className="md:col-span-4">
          <div className="overflow-hidden border border-black/15 bg-[#F5F4F0] p-2">
            {portrait.isReal && portrait.src ? (
              <img
                src={portrait.src}
                alt="Portrait of Joshua Kyle C. Dimayuga"
                className="aspect-[3/4] h-auto w-full object-cover object-top"
              />
            ) : (
              <div className="flex aspect-[3/4] items-center justify-center font-serif text-3xl text-[#030303]">
                JKD
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5 md:col-span-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A6800]">
              Card 01 // Profile Dossier
            </p>
            <h3 className="mt-1 font-serif text-3xl text-[#030303] sm:text-4xl">
              {detail.name}
            </h3>
          </div>

          <p className="text-sm leading-relaxed text-[#333333] sm:text-base">{detail.summary}</p>

          <div>
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#717171]">
              Personal Labels
            </p>
            <div className="flex flex-wrap gap-2">
              {detail.personalLabels.map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 border border-[#C99A00]/50 bg-[#FFFDF4] px-3 py-1 font-mono text-xs text-[#030303]"
                >
                  <Award className="h-3.5 w-3.5 text-[#C99A00]" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {detail.coreStrengths?.length > 0 && (
            <div>
              <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#717171]">
                Core Strengths
              </p>
              <div className="flex flex-wrap gap-2">
                {detail.coreStrengths.map((strength) => (
                  <span
                    key={strength}
                    className="border border-black/15 bg-[#F7F6F2] px-3 py-1 font-mono text-xs text-[#030303]"
                  >
                    {strength}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div>
        <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#717171]">
          Key Competencies
        </h4>
        <div className="grid gap-4 sm:grid-cols-2">
          {detail.competencies.map((comp, idx) => {
            const Icon = COMPETENCY_ICONS[idx % COMPETENCY_ICONS.length];
            return (
              <div
                key={comp.title}
                className="border border-black/10 bg-[#F7F6F2] p-4 transition hover:border-black/30"
              >
                <div className="mb-2 flex items-center gap-2">
                  <Icon className="h-4 w-4 text-[#8A6800]" />
                  <h5 className="font-serif text-xl text-[#030303]">{comp.title}</h5>
                </div>
                <p className="text-sm text-[#4A4A4A]">{comp.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
