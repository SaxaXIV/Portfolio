import { useState } from 'react';
import { Bug, ChevronDown, ClipboardCheck, Globe, Layers, Terminal } from 'lucide-react';

const TOOL_ICONS = {
  testrail: ClipboardCheck,
  jira: Bug,
  chrome: Globe,
  devtools: Terminal,
  sparked: Layers,
};

export default function TestingArsenalDetail({ card }) {
  const { tools } = card.detail;
  const [expandedTool, setExpandedTool] = useState('testrail');

  return (
    <div className="space-y-6">
      <p className="text-sm text-[#A0A0A0]">
        Select any tool below to inspect how it was applied across functional test execution,
        defect reproduction, and API response verification.
      </p>

      <div className="space-y-3">
        {tools.map((tool) => {
          const Icon = TOOL_ICONS[tool.id] || Terminal;
          const isOpen = expandedTool === tool.id;
          return (
            <div
              key={tool.id}
              className={`overflow-hidden rounded-lg border transition ${
                isOpen ? 'border-[#F5C400]/70 bg-[#141414]' : 'border-[#303030] bg-[#111111]'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedTool(isOpen ? null : tool.id)}
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded border border-[#B89A55]/60 bg-[#191919] text-[#F5C400]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-[#F5F5F5]">{tool.name}</h4>
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#B89A55]">
                      {tool.category}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 text-[#A0A0A0] transition-transform ${
                    isOpen ? 'rotate-180 text-[#F5C400]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-[#303030] bg-[#0B0B0B] px-5 py-4">
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {tool.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-2 rounded border border-[#262626] bg-[#131313] px-3 py-2 text-sm text-[#E5E5E5]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5C400]" />
                        <span>{cap}</span>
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
  );
}
