import { useState } from 'react';
import { ArrowRight, ChevronDown, ShieldCheck, Terminal } from 'lucide-react';

export default function QaTesterDetail({ card }) {
  const { company, role, applicationUnderTest, confidentialityNote, workflow, testingCategories } =
    card.detail;
  const [openIds, setOpenIds] = useState(['manual']);

  const toggleCategory = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-8">
      {/* Terminal-inspired Internship Header */}
      <div className="rounded-lg border border-[#303030] bg-[#0E100F] p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#303030] pb-3 font-mono text-xs">
          <div className="flex items-center gap-2 text-[#F5C400]">
            <Terminal className="h-4 w-4" />
            <span>QA_INTERNSHIP // {company.toUpperCase()}</span>
          </div>
          <span className="rounded border border-[#F5C400]/40 bg-[#F5C400]/10 px-2.5 py-0.5 text-[11px] text-[#FFE082]">
            AUT: {applicationUnderTest}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#A0A0A0]">Company</p>
            <p className="mt-0.5 font-display text-lg font-bold text-[#F5F5F5]">{company}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#A0A0A0]">Role</p>
            <p className="mt-0.5 font-display text-lg font-bold text-[#F5F5F5]">{role}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#A0A0A0]">
              Application Under Test
            </p>
            <p className="mt-0.5 font-display text-lg font-bold text-[#F5C400]">
              {applicationUnderTest}
            </p>
          </div>
        </div>

        <p className="mt-4 flex items-start gap-2 rounded border border-[#303030] bg-[#141615] p-3 text-xs text-[#A0A0A0]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B89A55]" />
          <span>{confidentialityNote}</span>
        </p>
      </div>

      {/* QA Workflow Visualization */}
      <div>
        <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
          QA Verification Pipeline
        </h4>
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#303030] bg-[#111111] p-4">
          {workflow.map((step, index) => (
            <div key={step} className="flex items-center gap-2">
              <div className="rounded border border-[#B89A55]/50 bg-[#191919] px-3 py-1.5 font-mono text-xs text-[#F5F5F5]">
                <span className="mr-1.5 text-[#F5C400]">0{index + 1}.</span>
                {step}
              </div>
              {index < workflow.length - 1 && (
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#B89A55]" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Six Expandable Testing Categories */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F5C400]">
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
            className="font-mono text-[11px] uppercase tracking-wider text-[#B89A55] hover:text-[#F5C400]"
          >
            {openIds.length === testingCategories.length ? 'Collapse All' : 'Expand All'}
          </button>
        </div>

        <div className="space-y-3">
          {testingCategories.map((cat, idx) => {
            const isOpen = openIds.includes(cat.id);
            return (
              <div
                key={cat.id}
                className="overflow-hidden rounded-lg border border-[#303030] bg-[#111111]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`qa-panel-${cat.id}`}
                  onClick={() => toggleCategory(cat.id)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-[#191919]"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#F5C400]">0{idx + 1}</span>
                    <span className="font-display text-base font-semibold text-[#F5F5F5]">
                      {cat.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="hidden rounded border border-[#303030] bg-[#080808] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#B89A55] sm:inline-block">
                      {cat.statusTag}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#A0A0A0] transition-transform ${
                        isOpen ? 'rotate-180 text-[#F5C400]' : ''
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`qa-panel-${cat.id}`}
                    className="border-t border-[#303030] bg-[#0C0D0C] px-4 py-3.5"
                  >
                    <ul className="space-y-2">
                      {cat.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#D4D4D4]">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C400]" />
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
