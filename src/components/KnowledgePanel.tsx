import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Phone, Share2 } from 'lucide-react';
import { ABOUT_INTERESTS, PERSONAL, type SearchTab } from '../data/portfolio';

interface KnowledgePanelProps {
  className?: string;
  onQuickSearch: (query: string) => void;
  onOpenAboutContact: () => void;
  onNavigateTab: (tab: SearchTab) => void;
}

const RELATED_PEOPLE_PRODUCTS = [
  { name: 'CodeQuest', role: 'EdTech Platform', query: 'CodeQuest' },
  { name: 'Workly', role: 'Productivity AI', query: 'Workly' },
  { name: 'FiscalPulse', role: 'Fiscal Intelligence', query: 'FiscalPulse' },
  { name: 'Camera Busy', role: 'Webcam Tool', query: 'Camera Busy' },
];

export function KnowledgePanel({
  className = '',
  onQuickSearch,
  onOpenAboutContact,
  onNavigateTab,
}: KnowledgePanelProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard may be restricted in non-HTTPS contexts
    }
  };

  const handleShareProfile = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      // Fallback silent
    }
  };

  return (
    <aside
      aria-label="Knowledge Panel for Shalom Akinade Eniola"
      className={`overflow-hidden rounded-xl border border-[#DADCE0] bg-[#FFFFFF] text-[#202124] ${className}`}
    >
      {/* Top 4-Color Accent Strip + Clean Monogram Header */}
      <div className="grid h-1 grid-cols-4" aria-hidden="true">
        <div className="bg-[#4285F4]" />
        <div className="bg-[#EA4335]" />
        <div className="bg-[#FBBC05]" />
        <div className="bg-[#34A853]" />
      </div>

      {/* Header Identity Block */}
      <div className="border-b border-[#DADCE0] p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div
              aria-hidden="true"
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#DADCE0] bg-[#F8F9FA] font-display text-lg font-bold tracking-tight text-[#202124]"
            >
              <span className="text-[#4285F4]">A</span>
              <span className="text-[#EA4335]">S</span>
              <span className="text-[#34A853]">E</span>
            </div>
            <div>
              <h2 className="font-display text-[22px] leading-tight font-semibold text-[#202124]">
                Shalom Akinade Eniola
              </h2>
              <p className="mt-1 text-xs font-medium text-[#5F6368]">
                Full-stack Developer | AI Engineer
              </p>
              <p className="text-xs text-[#5F6368]">Computer Science Student.</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleShareProfile}
            aria-label="Copy portfolio link"
            title="Copy portfolio link"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DADCE0] text-[#5F6368] transition-colors hover:bg-[#F8F9FA] hover:text-[#202124] focus-visible:outline-2 focus-visible:outline-[#4285F4]"
          >
            {copiedShare ? (
              <Check className="h-4 w-4 text-[#34A853]" aria-hidden="true" />
            ) : (
              <Share2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Professional Introduction & Key Facts */}
      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-sm leading-relaxed text-[#202124]">
          19-year-old full-stack developer and product builder studying Computer Science at the{' '}
          <strong className="font-semibold">Federal University of Lafia (FULAFIA)</strong>, Nigeria.{' '}
          <button
            type="button"
            onClick={() => onNavigateTab('about')}
            className="font-medium text-[#1A73E8] hover:underline"
          >
            About
          </button>
        </p>

        <dl className="space-y-2.5 border-t border-[#DADCE0] pt-3.5 text-sm">
          <div>
            <dt className="inline font-semibold text-[#202124]">Education: </dt>
            <dd className="inline text-[#5F6368]">
              Computer Science, Federal University of Lafia (FULAFIA)
            </dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[#202124]">Age: </dt>
            <dd className="inline text-[#5F6368]">19</dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[#202124]">Technical interests: </dt>
            <dd className="inline text-[#5F6368]">
              {ABOUT_INTERESTS.map((i) => i.title).join(', ')}
            </dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[#202124]">Core stack: </dt>
            <dd className="inline text-[#5F6368]">
              React, Next.js, TypeScript, JavaScript, Node.js, Tailwind CSS, Firebase, Supabase
            </dd>
          </div>
          <div>
            <dt className="inline font-semibold text-[#202124]">Recognition: </dt>
            <dd className="inline text-[#5F6368]">Build4MDA — Semi-Finalist (FiscalPulse + Cash Water Flow)</dd>
          </div>
        </dl>

        {/* Profiles Section */}
        <div className="border-t border-[#DADCE0] pt-3.5">
          <h3 className="text-xs font-semibold tracking-wide text-[#5F6368] uppercase">
            Profiles
          </h3>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <a
              href={PERSONAL.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-[#DADCE0] px-3 py-2 text-xs font-medium text-[#202124] transition-colors hover:bg-[#F8F9FA] hover:text-[#1A73E8]"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#5F6368]" aria-hidden="true" />
            </a>
            <a
              href={PERSONAL.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-[#DADCE0] px-3 py-2 text-xs font-medium text-[#202124] transition-colors hover:bg-[#F8F9FA] hover:text-[#1A73E8]"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#5F6368]" aria-hidden="true" />
            </a>
            <a
              href="https://code-quest-eight-gamma.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-[#DADCE0] px-3 py-2 text-xs font-medium text-[#202124] transition-colors hover:bg-[#F8F9FA] hover:text-[#1A73E8]"
            >
              <span>CodeQuest</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#5F6368]" aria-hidden="true" />
            </a>
            <a
              href="https://get-workly.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-lg border border-[#DADCE0] px-3 py-2 text-xs font-medium text-[#202124] transition-colors hover:bg-[#F8F9FA] hover:text-[#1A73E8]"
            >
              <span>Workly</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#5F6368]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Contact Information */}
        <div className="border-t border-[#DADCE0] pt-3.5">
          <h3 className="text-xs font-semibold tracking-wide text-[#5F6368] uppercase">
            Contact
          </h3>
          <div className="mt-2.5 space-y-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <a
                href={`mailto:${PERSONAL.email}`}
                className="inline-flex min-w-0 items-center gap-2 text-[#1A73E8] hover:underline"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#5F6368]" aria-hidden="true" />
                <span className="truncate">{PERSONAL.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1 rounded border border-[#DADCE0] px-2 py-1 text-[11px] font-medium text-[#5F6368] transition-colors hover:bg-[#F8F9FA] hover:text-[#202124]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3 text-[#34A853]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <a
              href={PERSONAL.phoneHref}
              className="inline-flex items-center gap-2 text-[#202124] tabular-nums hover:text-[#1A73E8] hover:underline"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#5F6368]" aria-hidden="true" />
              <span>{PERSONAL.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={onOpenAboutContact}
              className="mt-1 inline-flex min-h-[38px] w-full items-center justify-center rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-4 py-2 text-xs font-medium text-[#1A73E8] transition-colors hover:bg-[#E8F0FE]"
            >
              Send a message via email composer
            </button>
          </div>
        </div>

        {/* People Also Search For */}
        <div className="border-t border-[#DADCE0] pt-3.5">
          <h3 className="text-xs font-semibold tracking-wide text-[#5F6368] uppercase">
            Featured builds searched
          </h3>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {RELATED_PEOPLE_PRODUCTS.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => onQuickSearch(item.query)}
                className="rounded-lg border border-[#DADCE0] bg-[#FFFFFF] px-3 py-2 text-left transition-colors hover:bg-[#F8F9FA]"
              >
                <div className="truncate text-xs font-medium text-[#1A73E8]">{item.name}</div>
                <div className="truncate text-[11px] text-[#5F6368]">{item.role}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
