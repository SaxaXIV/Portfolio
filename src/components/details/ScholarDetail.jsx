import { Award, GraduationCap, Palette } from 'lucide-react';

export default function ScholarDetail({ card }) {
  const { primaryEducation, secondaryEducation } = card.detail;

  return (
    <div className="space-y-8">
      {/* Primary Academic Honor Plaque */}
      <div className="relative overflow-hidden rounded-xl border border-[#F5C400]/60 bg-gradient-to-br from-[#19150A] via-[#111111] to-[#0D0D0D] p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#303030] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#F5C400] bg-[#F5C400]/15 text-[#F5C400]">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5C400]">
                Higher Education // {primaryEducation.years}
              </p>
              <h3 className="font-display text-xl font-bold text-[#F5F5F5] sm:text-2xl">
                {primaryEducation.institution}
              </h3>
            </div>
          </div>

          <span className="rounded border border-[#F5C400] bg-[#F5C400] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#080808]">
            Dean&apos;s Lister × 3 Consecutive
          </span>
        </div>

        <p className="font-serif text-xl italic text-[#FFE082] sm:text-2xl">
          {primaryEducation.degree}
        </p>

        {/* GPA Record Cards */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {primaryEducation.gpaRecords.map((record) => (
            <div
              key={record.term}
              className="rounded-lg border border-[#303030] bg-[#141414] p-4"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#B89A55]">
                {record.status}
              </p>
              <p className="mt-1 font-display text-3xl font-bold text-[#F5C400]">{record.gpa}</p>
              <p className="mt-1 text-xs text-[#A0A0A0]">{record.term}</p>
            </div>
          ))}
        </div>

        <ul className="mt-6 space-y-2 border-t border-[#303030] pt-5">
          {primaryEducation.achievements.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-[#E5E5E5]">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C400]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Toon City Academy Workshop */}
      <div className="rounded-lg border border-[#303030] bg-[#111111] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded border border-[#B89A55]/60 bg-[#191919] text-[#B89A55]">
              <Palette className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B89A55]">
                Specialized Training // {secondaryEducation.years}
              </p>
              <h4 className="font-display text-lg font-bold text-[#F5F5F5]">
                {secondaryEducation.institution}
              </h4>
            </div>
          </div>
          <span className="rounded border border-[#303030] bg-[#191919] px-3 py-1 font-mono text-xs text-[#F5F5F5]">
            {secondaryEducation.program}
          </span>
        </div>
        <p className="mt-4 text-sm text-[#A0A0A0]">{secondaryEducation.note}</p>
      </div>
    </div>
  );
}
