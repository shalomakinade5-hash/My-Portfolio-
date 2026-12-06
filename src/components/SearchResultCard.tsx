import { useState } from 'react';
import { ChevronDown, ExternalLink, GitBranch } from 'lucide-react';
import type { SearchResultEntry, SearchTab } from '../data/portfolio';
import { ResultFavicon } from './SearchIcons';

interface SearchResultCardProps {
  result: SearchResultEntry;
  onNavigateTab: (tab: SearchTab) => void;
  onQuickSearch?: (q: string) => void;
}

export function SearchResultCard({
  result,
  onNavigateTab,
}: SearchResultCardProps) {
  const [expanded, setExpanded] = useState(false);

  const hasExpandableDetails =
    Boolean(result.subComponents?.length) || Boolean(result.highlights?.length);

  const getStatusColor = (tone?: SearchResultEntry['statusTone']) => {
    if (tone === 'live') return 'text-[#137333]';
    if (tone === 'dev') return 'text-[#B06000]';
    return 'text-[#1A73E8]';
  };

  return (
    <article className="py-4">
      {/* Site Identity + Breadcrumb */}
      <div className="flex items-center gap-3">
        <ResultFavicon kind={result.favicon} />
        <div className="min-w-0 leading-tight">
          <div className="truncate text-sm font-medium text-[#202124]">{result.siteName}</div>
          <div className="truncate text-xs text-[#5F6368]">{result.breadcrumb}</div>
        </div>
      </div>

      {/* Blue Clickable Title */}
      <div className="mt-1.5">
        {result.url ? (
          <a
            href={result.url}
            target={result.url.startsWith('mailto:') ? undefined : '_blank'}
            rel={result.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            className="group inline-flex items-center gap-1.5 text-[20px] leading-[1.3] font-medium text-[#1A73E8] hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4]"
          >
            <span>{result.title}</span>
            {!result.url.startsWith('mailto:') && (
              <ExternalLink
                className="h-4 w-4 shrink-0 opacity-65 transition-opacity group-hover:opacity-100"
                aria-hidden="true"
              />
            )}
          </a>
        ) : (
          <button
            type="button"
            onClick={() => onNavigateTab(result.internalTab ?? 'about')}
            className="text-left text-[20px] leading-[1.3] font-medium text-[#1A73E8] hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4]"
          >
            {result.title}
          </button>
        )}
      </div>

      {/* Unboxed Inline Metadata */}
      {(result.statusText || (result.metaParts && result.metaParts.length > 0)) && (
        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5F6368]">
          {result.statusText && (
            <span className={`font-semibold ${getStatusColor(result.statusTone)}`}>
              {result.statusText}
            </span>
          )}
          {result.statusText && result.metaParts && result.metaParts.length > 0 && (
            <span aria-hidden="true">·</span>
          )}
          {result.metaParts?.map((part, idx) => (
            <span key={part} className="inline-flex items-center gap-2">
              <span>{part}</span>
              {idx < (result.metaParts?.length ?? 0) - 1 && (
                <span aria-hidden="true">·</span>
              )}
            </span>
          ))}
        </div>
      )}

      {/* Snippet Description */}
      <p className="mt-1.5 max-w-[65ch] text-sm leading-[1.58] text-[#4D5156]">
        {result.description}
      </p>

      {/* Action / Secondary Links Row */}
      {(result.githubUrl || hasExpandableDetails || result.internalTab) && (
        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
          {result.githubUrl && (
            <a
              href={result.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#1A73E8] hover:underline"
            >
              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub Repository</span>
            </a>
          )}

          {hasExpandableDetails && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1 font-medium text-[#1A73E8] hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-[#4285F4]"
            >
              <span>{expanded ? 'Hide details' : 'View features & details'}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  expanded ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          )}

          {result.url && result.category === 'project' && (
            <a
              href={result.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#5F6368] hover:text-[#1A73E8] hover:underline"
            >
              <span>Open live site</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}

          {!result.url && result.internalTab && (
            <button
              type="button"
              onClick={() => onNavigateTab(result.internalTab!)}
              className="font-medium text-[#5F6368] hover:text-[#1A73E8] hover:underline"
            >
              Open full {result.internalTab} view
            </button>
          )}
        </div>
      )}

      {/* Google Sitelinks (e.g., on Main Profile Result) */}
      {result.sitelinks && result.sitelinks.length > 0 && (
        <div className="mt-3.5 grid grid-cols-1 gap-x-8 gap-y-3 pl-2 sm:grid-cols-2 sm:pl-4">
          {result.sitelinks.map((sitelink) => (
            <div key={sitelink.title} className="min-w-0">
              <button
                type="button"
                onClick={() => onNavigateTab(sitelink.targetTab)}
                className="text-left text-[15px] font-medium text-[#1A73E8] hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-[#4285F4]"
              >
                {sitelink.title}
              </button>
              <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#5F6368]">
                {sitelink.subtitle}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Expandable Features / Sub-Components */}
      {expanded && hasExpandableDetails && (
        <div className="mt-3 rounded-lg border border-[#DADCE0] bg-[#F8F9FA] p-4">
          {result.subComponents && result.subComponents.length > 0 && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {result.subComponents.map((sub) => (
                <div
                  key={sub.name}
                  className="rounded-md border border-[#DADCE0] bg-[#FFFFFF] p-3"
                >
                  <div className="text-sm font-semibold text-[#202124]">{sub.name}</div>
                  <div className="text-xs font-medium text-[#1A73E8]">{sub.role}</div>
                  <ul className="mt-1.5 space-y-1 text-xs text-[#5F6368]">
                    {sub.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-1.5">
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#4285F4]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {result.highlights && result.highlights.length > 0 && (
            <ul
              className={`space-y-1.5 text-xs leading-relaxed text-[#202124] ${
                result.subComponents?.length ? 'mt-3 border-t border-[#DADCE0] pt-3' : ''
              }`}
            >
              {result.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34A853]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {result.architectureNote && (
            <p className="mt-3 border-t border-[#DADCE0] pt-2.5 text-xs leading-relaxed text-[#5F6368]">
              {result.architectureNote}
            </p>
          )}
        </div>
      )}
    </article>
  );
}
