import { Award, Code2, Layers, Sparkles, Users } from 'lucide-react';
import { getMediaAsset } from '../../data/assets';

const COMPETENCY_ICONS = [Code2, Layers, Users, Sparkles];

export default function DeveloperDetail({ card }) {
  const { detail } = card;
  const portrait = getMediaAsset('profile1.jpg');

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-12 md:items-start">
        {/* Portrait or clean bespoke frame */}
        <div className="md:col-span-4">
          <div className="overflow-hidden rounded-lg border border-[#303030] bg-[#111111]">
            {portrait.isReal && portrait.src ? (
              <img
                src={portrait.src}
                alt="Portrait of Joshua Kyle C. Dimayuga"
                className="aspect-[3/4] h-auto w-full object-cover object-top"
              />
            ) : (
              <div className="flex aspect-[3/4] flex-col items-center justify-center p-6 text-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#F5C400] bg-[#191919] font-display text-2xl font-bold text-[#F5C400]">
                  JKD
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F5F5]">
                  profile1.jpg
                </p>
                <p className="mt-2 text-xs text-[#A0A0A0]">
                  Drop <code className="text-[#FFE082]">profile1.jpg</code> into{' '}
                  <code className="text-[#FFE082]">src/assets/media/</code> to display your original
                  portrait here.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Profile Summary & Personal Labels */}
        <div className="space-y-5 md:col-span-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#B89A55]">
              Card 01 // Profile Dossier
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
              {detail.name}
            </h3>
          </div>

          <p className="text-sm leading-relaxed text-[#D4D4D4] sm:text-base">{detail.summary}</p>

          <div>
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0]">
              Personal Labels
            </p>
            <div className="flex flex-wrap gap-2">
              {detail.personalLabels.map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded border border-[#B89A55]/60 bg-[#191919] px-3 py-1 font-mono text-xs text-[#FFE082]"
                >
                  <Award className="h-3.5 w-3.5 text-[#F5C400]" />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Key Competencies */}
      <div>
        <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
          Key Competencies
        </h4>
        <div className="grid gap-4 sm:grid-cols-2">
          {detail.competencies.map((comp, idx) => {
            const Icon = COMPETENCY_ICONS[idx % COMPETENCY_ICONS.length];
            return (
              <div
                key={comp.title}
                className="rounded-lg border border-[#303030] bg-[#111111] p-4 transition hover:border-[#B89A55]"
              >
                <div className="mb-2 flex items-center gap-2">
                  <Icon className="h-4 w-4 text-[#F5C400]" />
                  <h5 className="font-display text-base font-semibold text-[#F5F5F5]">
                    {comp.title}
                  </h5>
                </div>
                <p className="text-sm text-[#A0A0A0]">{comp.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
