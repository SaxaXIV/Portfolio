import { Award, Briefcase, CheckCircle2, Coffee } from 'lucide-react';
import { getMediaAsset } from '../../data/assets';

export default function CoffeeMasterDetail({ card }) {
  const {
    company,
    role,
    years,
    achievements,
    transferableSkills,
    techTranslations = [],
  } = card.detail;
  const photo = getMediaAsset('starbucks.jpg');

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-12 md:items-start">
        <div className="md:col-span-5">
          <div className="overflow-hidden border border-black/15 bg-[#F4EDE2] p-2">
            {photo.isReal && photo.src ? (
              <img
                src={photo.src}
                alt="Joshua Kyle C. Dimayuga — Starbucks Coffee Master"
                className="h-auto w-full object-cover object-top"
              />
            ) : (
              <div className="flex aspect-[4/5] items-center justify-center">
                <Coffee className="h-9 w-9 text-[#8A6800]" />
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6 md:col-span-7">
          <div className="border border-[#C99A00]/50 bg-[#F7F1E5] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#8A6800]">
                <Award className="h-4 w-4" />
                Certified Coffee Master
              </span>
              <span className="font-mono text-xs text-[#4A4A4A]">{years}</span>
            </div>
            <h3 className="mt-2 font-serif text-3xl text-[#030303]">{company}</h3>
            <p className="font-serif text-xl italic text-[#4A4A4A]">{role}</p>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#717171]">
              Achievements &amp; Responsibilities
            </h4>
            <ul className="space-y-3">
              {achievements.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border border-black/10 bg-[#F7F6F2] p-4 text-sm text-[#222222]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A00]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#717171]">
              Transferable Skills
            </h4>
            <div className="flex flex-wrap gap-2">
              {transferableSkills.map((skill) => (
                <span
                  key={skill}
                  className="border border-black/15 bg-white px-3 py-1.5 font-mono text-xs text-[#030303]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {techTranslations.length > 0 && (
        <div className="border-t border-black/10 pt-6">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#8A6800]">
            <Briefcase className="h-4 w-4" />
            <span>How This Translates to Engineering, Design &amp; QA Teams</span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {techTranslations.map((item) => (
              <div key={item.skill} className="border border-black/10 bg-[#F7F6F2] p-4">
                <h5 className="font-serif text-lg text-[#030303]">{item.skill}</h5>
                <p className="mt-2 text-xs leading-relaxed text-[#4A4A4A]">{item.application}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
