import { Award, GraduationCap, Palette } from 'lucide-react';

export default function ScholarDetail({ card }) {
  const { primaryEducation, highSchool, secondaryEducation } = card.detail;

  return (
    <div className="space-y-8">
      <div className="border border-[#C99A00]/60 bg-[#FAF7EE] p-6 sm:p-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center border border-[#C99A00] bg-white text-[#8A6800]">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8A6800]">
                Higher Education // {primaryEducation.years}
              </p>
              <h3 className="font-serif text-2xl text-[#030303] sm:text-3xl">
                {primaryEducation.institution}
              </h3>
            </div>
          </div>

          <span className="bg-[#030303] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#F5C400]">
            Dean&apos;s Lister × 3 Consecutive
          </span>
        </div>

        <p className="font-serif text-2xl italic text-[#4A4A4A]">{primaryEducation.degree}</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {primaryEducation.gpaRecords.map((record) => (
            <div key={record.term} className="border border-black/10 bg-white p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A6800]">
                {record.status}
              </p>
              <p className="mt-1 font-serif text-4xl text-[#030303]">{record.gpa}</p>
              <p className="mt-1 text-xs text-[#4A4A4A]">{record.term}</p>
            </div>
          ))}
        </div>

        <ul className="mt-6 space-y-2 border-t border-black/10 pt-5">
          {primaryEducation.achievements.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-[#222222]">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#C99A00]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {highSchool && (
        <div className="border border-black/10 bg-[#FFFFFF] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#595959]">
                High School // {highSchool.years}
              </p>
              <h4 className="mt-0.5 font-serif text-xl text-[#030303]">
                {highSchool.institution}
              </h4>
            </div>
            <span className="border border-black/15 bg-[#F7F6F2] px-3 py-1 font-mono text-xs text-[#030303]">
              {highSchool.program}
            </span>
          </div>
        </div>
      )}

      <div className="border border-black/10 bg-[#F7F6F2] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center border border-black/15 bg-white text-[#2B5164]">
              <Palette className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#717171]">
                Specialized Training // {secondaryEducation.years}
              </p>
              <h4 className="font-serif text-xl text-[#030303]">
                {secondaryEducation.institution}
              </h4>
            </div>
          </div>
          <span className="border border-black/15 bg-white px-3 py-1 font-mono text-xs text-[#030303]">
            {secondaryEducation.program}
          </span>
        </div>
        <p className="mt-4 text-sm text-[#4A4A4A]">{secondaryEducation.note}</p>
      </div>
    </div>
  );
}
