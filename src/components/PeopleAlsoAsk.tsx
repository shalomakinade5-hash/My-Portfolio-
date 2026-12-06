import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PEOPLE_ALSO_ASK, type SearchTab } from '../data/portfolio';

interface PeopleAlsoAskProps {
  onNavigateTab: (tab: SearchTab) => void;
}

export function PeopleAlsoAsk({ onNavigateTab }: PeopleAlsoAskProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section aria-label="People also ask" className="my-5">
      <h2 className="pb-2 text-[20px] font-medium text-[#202124]">People also ask</h2>
      <div className="divide-y divide-[#DADCE0] border-y border-[#DADCE0]">
        {PEOPLE_ALSO_ASK.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                className="flex min-h-[44px] w-full items-center justify-between gap-4 py-3 text-left text-[15px] font-normal text-[#202124] transition-colors hover:bg-[#F8F9FA] focus-visible:outline-2 focus-visible:outline-[#4285F4]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#5F6368] transition-transform duration-150 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && (
                <div className="pb-4 text-sm leading-relaxed text-[#4D5156]">
                  <p>{item.answer}</p>
                  <button
                    type="button"
                    onClick={() => onNavigateTab(item.targetTab)}
                    className="mt-2 text-xs font-medium text-[#1A73E8] hover:underline"
                  >
                    {item.linkLabel} →
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
