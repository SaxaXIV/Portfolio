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
          <div className="overflow-hidden rounded-lg border border-[#B89A55]/50 bg-[#14100C]">
            {photo.isReal && photo.src ? (
              <img
                src={photo.src}
                alt="Joshua Kyle C. Dimayuga — Starbucks Coffee Master"
                className="h-auto w-full object-cover object-top"
              />
            ) : (
              <div className="flex aspect-[4/5] flex-col items-center justify-center p-6 text-center">
                <Coffee className="h-9 w-9 text-[#F5C400]" />
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6 md:col-span-7">
          <div className="rounded-lg border border-[#B89A55]/50 bg-gradient-to-br from-[#19130D] to-[#111111] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#F5C400]">
                <Award className="h-4 w-4" />
                Certified Coffee Master
              </span>
              <span className="font-mono text-xs text-[#B89A55]">{years}</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F5F5]">{company}</h3>
            <p className="font-serif text-lg italic text-[#FFE082]">{role}</p>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#B89A55]">
              Achievements &amp; Responsibilities
            </h4>
            <ul className="space-y-3">
              {achievements.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-[#303030] bg-[#111111] p-4 text-sm text-[#E5E5E5]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C400]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#B89A55]">
              Transferable Skills
            </h4>
            <div className="flex flex-wrap gap-2">
              {transferableSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded border border-[#B89A55]/50 bg-[#1B150E] px-3 py-1.5 font-mono text-xs text-[#FFE082]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Direct Value for IT, UI/UX & QA Teams */}
      {techTranslations.length > 0 && (
        <div className="border-t border-[#303030] pt-6">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
            <Briefcase className="h-4 w-4" />
            <span>How This Translates to Engineering, Design &amp; QA Teams</span>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {techTranslations.map((item) => (
              <div
                key={item.skill}
                className="rounded-lg border border-[#303030] bg-[#111111] p-4"
              >
                <h5 className="font-display text-sm font-bold text-[#FFE082]">{item.skill}</h5>
                <p className="mt-2 text-xs leading-relaxed text-[#A0A0A0]">{item.application}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
