import { useState } from 'react';
import { ArrowRight, ChevronDown, ShieldCheck, Terminal } from 'lucide-react';

export default function QaTesterDetail({ card }) {
  const {
    company,
    role,
    years,
    applicationUnderTest,
    confidentialityNote,
    workflow,
    testingCategories,
  } = card.detail;
  const [openIds, setOpenIds] = useState(['manual']);

  const toggleCategory = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-8">
      <div className="border border-[#90211D]/25 bg-[#F2EBDE] p-5 text-[#030303]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#90211D]/15 pb-3 font-mono text-xs">
          <div className="flex items-center gap-2 text-[#90211D]">
            <Terminal className="h-4 w-4" />
            <span>
              QA_INTERNSHIP // {company.toUpperCase()}
              {years ? ` (${years})` : ''}
            </span>
          </div>
          <span className="border border-[#90211D]/40 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#90211D]">
            AUT: {applicationUnderTest}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#6F2623]">Company</p>
            <p className="mt-0.5 font-serif text-2xl text-[#030303]">{company}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#6F2623]">Role</p>
            <p className="mt-0.5 font-serif text-2xl text-[#030303]">{role}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#6F2623]">
              Application Under Test
            </p>
            <p className="mt-0.5 font-serif text-2xl text-[#90211D]">{applicationUnderTest}</p>
          </div>
        </div>

        <p className="mt-4 flex items-start gap-2 border border-black/10 bg-white p-3 text-xs text-[#4A4A4A]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#90211D]" />
          <span>{confidentialityNote}</span>
        </p>
      </div>

      <div>
        <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#90211D]">
          QA Verification Pipeline
        </h4>
        <div className="flex flex-wrap items-center gap-2 border border-black/10 bg-[#F7F6F2] p-4">
          {workflow.map((step, index) => (
            <div key={step} className="flex items-center gap-2">
              <div className="border border-black/15 bg-white px-3 py-1.5 font-mono text-xs text-[#030303]">
                <span className="mr-1.5 text-[#90211D]">0{index + 1}.</span>
                {step}
              </div>
              {index < workflow.length - 1 && (
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#90211D]" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#90211D]">
            Testing Categories ({testingCategories.length})
          </h4>
          <button
            type="button"
            onClick={() =>
              setOpenIds(
                openIds.length === testingCategories.length
                  ? []
                  : testingCategories.map((c) => c.id)
              )
            }
            className="font-mono text-[11px] uppercase tracking-wider text-[#4A4A4A] hover:text-[#030303]"
          >
            {openIds.length === testingCategories.length ? 'Collapse All' : 'Expand All'}
          </button>
        </div>

        <div className="space-y-3">
          {testingCategories.map((cat, idx) => {
            const isOpen = openIds.includes(cat.id);
            return (
              <div key={cat.id} className="overflow-hidden border border-black/10 bg-[#F7F6F2]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`qa-panel-${cat.id}`}
                  onClick={() => toggleCategory(cat.id)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-[#EFECE6]"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#90211D]">0{idx + 1}</span>
                    <span className="font-serif text-xl text-[#030303]">{cat.title}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="hidden border border-black/15 bg-white px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#90211D] sm:inline-block">
                      {cat.statusTag}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#4A4A4A] transition-transform ${
                        isOpen ? 'rotate-180 text-[#90211D]' : ''
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`qa-panel-${cat.id}`}
                    className="border-t border-black/10 bg-white px-4 py-3.5"
                  >
                    <ul className="space-y-2">
                      {cat.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#333333]">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#90211D]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
