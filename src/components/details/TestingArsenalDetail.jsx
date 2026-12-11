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
      <p className="text-sm text-[#4A4A4A]">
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
              className={`overflow-hidden border transition ${
                isOpen ? 'border-[#2B5164] bg-[#F6F5F4]' : 'border-black/10 bg-[#FAFAFA]'
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedTool(isOpen ? null : tool.id)}
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center border border-[#2B5164]/30 bg-white text-[#2B5164]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-[#030303]">{tool.name}</h4>
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#2B5164]">
                      {tool.category}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 text-[#4A4A4A] transition-transform ${
                    isOpen ? 'rotate-180 text-[#2B5164]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-black/10 bg-white px-5 py-4">
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {tool.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-center gap-2 border border-black/10 bg-[#F7F6F2] px-3 py-2 text-sm text-[#222222]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2B5164]" />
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
