import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  PERSONAL,
  RELATED_SEARCHES,
  SEARCH_RESULTS,
  type SearchResultEntry,
  type SearchTab,
} from './data/portfolio';
import { SearchHeader } from './components/SearchHeader';
import { SearchResultCard } from './components/SearchResultCard';
import { KnowledgePanel } from './components/KnowledgePanel';
import { PeopleAlsoAsk } from './components/PeopleAlsoAsk';
import {
  AboutTabView,
  ExperienceTabView,
  ProjectsTabView,
  SkillsTabView,
} from './components/TabViews';

const DEFAULT_QUERY = 'Shalom Akinade Eniola';

function scoreResult(entry: SearchResultEntry, rawQuery: string): number {
  const q = rawQuery.trim().toLowerCase();
  if (!q || q === DEFAULT_QUERY.toLowerCase()) {
    return 1000 - entry.rank;
  }

  let score = 0;
  const titleLower = entry.title.toLowerCase();
  const siteLower = entry.siteName.toLowerCase();
  const descLower = entry.description.toLowerCase();
  const metaLower = (entry.metaParts ?? []).join(' ').toLowerCase();
  const extraLower = [
    ...(entry.highlights ?? []),
    ...(entry.subComponents?.flatMap((s) => [s.name, s.role, ...s.points]) ?? []),
    entry.architectureNote ?? '',
  ]
    .join(' ')
    .toLowerCase();

  // Direct full-phrase checks
  if (entry.keywords.some((k) => k === q)) score += 120;
  if (titleLower.includes(q)) score += 90;
  if (siteLower.includes(q)) score += 80;
  if (entry.keywords.some((k) => k.includes(q))) score += 60;
  if (metaLower.includes(q)) score += 45;
  if (descLower.includes(q)) score += 35;
  if (extraLower.includes(q)) score += 25;

  // Token-level checks for multi-word queries like "work experience" or "full stack"
  const tokens = q.split(/\s+/).filter((t) => t.length > 1);
  if (tokens.length > 1) {
    let matchedTokens = 0;
    for (const token of tokens) {
      const hit =
        titleLower.includes(token) ||
        siteLower.includes(token) ||
        descLower.includes(token) ||
        metaLower.includes(token) ||
        extraLower.includes(token) ||
        entry.keywords.some((k) => k.includes(token));
      if (hit) matchedTokens += 1;
    }
    if (matchedTokens === tokens.length) {
      score += 55;
    } else if (matchedTokens > 0) {
      score += matchedTokens * 15;
    }
  }

  return score > 0 ? score * 10 - entry.rank : 0;
}

export default function App() {
  const [query, setQuery] = useState(DEFAULT_QUERY);
  const [activeTab, setActiveTab] = useState<SearchTab>('all');

  const isDefaultSearch =
    query.trim() === '' || query.trim().toLowerCase() === DEFAULT_QUERY.toLowerCase();

  const matchedResults = useMemo(() => {
    const scored = SEARCH_RESULTS.map((entry) => ({
      entry,
      score: scoreResult(entry, query),
    }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);

    return scored.map((item) => item.entry);
  }, [query]);

  const handleSubmitSearch = (nextQuery: string) => {
    const cleaned = nextQuery.trim() || DEFAULT_QUERY;
    setQuery(cleaned);
    setActiveTab('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickSearch = (nextQuery: string) => {
    setQuery(nextQuery);
    setActiveTab('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetAll = () => {
    setQuery(DEFAULT_QUERY);
    setActiveTab('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToContact = () => {
    setActiveTab('about');
    window.setTimeout(() => {
      document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleTabChange = (tab: SearchTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const primarySeven = matchedResults.slice(0, 7);
  const remainingResults = matchedResults.slice(7);
  const hasProfileFirst = matchedResults[0]?.id === 'profile-main';

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#202124]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-[#1A73E8] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#FFFFFF]"
      >
        Skip to search results
      </a>

      <SearchHeader
        query={query}
        activeTab={activeTab}
        onQueryChange={setQuery}
        onSubmitSearch={handleSubmitSearch}
        onTabChange={handleTabChange}
        onResetAll={handleResetAll}
        onJumpToContact={handleJumpToContact}
      />

      <main id="main-content" className="mx-auto max-w-[1280px] px-4 py-4 sm:px-6 lg:px-8">
        {/* Google Results Stats Line (aligned with search bar on desktop) */}
        <div className="mb-3 text-xs text-[#5F6368] md:pl-[138px]">
          {activeTab === 'all' ? (
            <span>
              About {matchedResults.length} {matchedResults.length === 1 ? 'result' : 'results'}{' '}
              (0.31 seconds)
            </span>
          ) : (
            <span className="capitalize">
              {activeTab} view · Shalom Akinade Eniola
            </span>
          )}
        </div>

        {/* Two-Column SERP Layout: Results Left (~652px) + Knowledge Panel Right (368px) */}
        <div className="flex flex-col gap-10 md:pl-[138px] lg:flex-row lg:items-start lg:gap-14">
          {/* Left Main Content Column */}
          <div className="min-w-0 flex-1 max-w-[660px]">
            {activeTab === 'all' && (
              <>
                {matchedResults.length === 0 ? (
                  <div className="rounded-xl border border-[#DADCE0] bg-[#FFFFFF] p-6">
                    <p className="text-base text-[#202124]">
                      Your search - <strong className="font-semibold">{query}</strong> - did not
                      match any portfolio records.
                    </p>
                    <p className="mt-3 text-sm font-medium text-[#202124]">Suggestions:</p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-[#5F6368]">
                      <li>Check spelling or try broader keywords like React, Python, AI, or Backend.</li>
                      <li>Explore Projects, About, Skills, or Experience tabs above.</li>
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {['Shalom Akinade Eniola', 'Projects', 'React', 'Python', 'Contact'].map(
                        (suggestion) => (
                          <button
                            key={suggestion}
                            type="button"
                            onClick={() => handleQuickSearch(suggestion)}
                            className="rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-medium text-[#1A73E8] transition-colors hover:bg-[#E8F0FE]"
                          >
                            {suggestion}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                ) : (
                  <div>
                    {/* First Result (on mobile, Knowledge Panel appears right after Profile result) */}
                    {primarySeven.map((result, idx) => (
                      <div key={result.id}>
                        <SearchResultCard
                          result={result}
                          onNavigateTab={handleTabChange}
                          onQuickSearch={handleQuickSearch}
                        />
                        {idx === 0 && hasProfileFirst && (
                          <KnowledgePanel
                            className="my-4 lg:hidden"
                            onQuickSearch={handleQuickSearch}
                            onOpenAboutContact={handleJumpToContact}
                            onNavigateTab={handleTabChange}
                          />
                        )}
                      </div>
                    ))}

                    {/* Mobile Knowledge Panel fallback when profile isn't #1 */}
                    {!hasProfileFirst && (
                      <KnowledgePanel
                        className="my-4 lg:hidden"
                        onQuickSearch={handleQuickSearch}
                        onOpenAboutContact={handleJumpToContact}
                        onNavigateTab={handleTabChange}
                      />
                    )}

                    {/* People Also Ask Accordion (shown on default or broad queries) */}
                    {(isDefaultSearch || matchedResults.length >= 3) && (
                      <PeopleAlsoAsk onNavigateTab={handleTabChange} />
                    )}

                    {/* Remaining Portfolio Results */}
                    {remainingResults.length > 0 && (
                      <div>
                        {remainingResults.map((result) => (
                          <SearchResultCard
                            key={result.id}
                            result={result}
                            onNavigateTab={handleTabChange}
                            onQuickSearch={handleQuickSearch}
                          />
                        ))}
                      </div>
                    )}

                    {/* Related Searches */}
                    <section aria-label="Related searches" className="mt-6 border-t border-[#DADCE0] pt-6">
                      <h2 className="text-[20px] font-medium text-[#202124]">Related searches</h2>
                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {RELATED_SEARCHES.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => handleQuickSearch(term)}
                            className="flex min-h-[44px] items-center gap-3 rounded-full bg-[#F1F3F4] px-4 py-2.5 text-left text-sm font-medium text-[#202124] transition-colors hover:bg-[#E8EAED] focus-visible:outline-2 focus-visible:outline-[#4285F4]"
                          >
                            <Search className="h-4 w-4 shrink-0 text-[#5F6368]" aria-hidden="true" />
                            <span className="truncate">Shalom Akinade Eniola {term.toLowerCase()}</span>
                          </button>
                        ))}
                      </div>
                    </section>
                  </div>
                )}
              </>
            )}

            {activeTab === 'projects' && <ProjectsTabView query={query} />}
            {activeTab === 'about' && <AboutTabView />}
            {activeTab === 'skills' && <SkillsTabView onSelectSkill={handleQuickSearch} />}
            {activeTab === 'experience' && <ExperienceTabView />}
          </div>

          {/* Right Column: Desktop Knowledge Panel */}
          <div className="hidden w-[368px] shrink-0 lg:block">
            <KnowledgePanel
              onQuickSearch={handleQuickSearch}
              onOpenAboutContact={handleJumpToContact}
              onNavigateTab={handleTabChange}
            />
          </div>
        </div>
      </main>

      {/* Google-Inspired Footer */}
      <footer className="mt-14 border-t border-[#DADCE0] bg-[#F2F2F2] text-sm text-[#5F6368]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-[#DADCE0] py-3 text-xs md:pl-[138px]">
            <span className="font-medium text-[#202124]">Nigeria</span>
            <span aria-hidden="true">·</span>
            <span>Federal University of Lafia (FULAFIA) — Computer Science</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 py-3.5 text-xs md:pl-[138px]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <button
                type="button"
                onClick={() => handleTabChange('projects')}
                className="hover:text-[#202124] hover:underline"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => handleTabChange('about')}
                className="hover:text-[#202124] hover:underline"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => handleTabChange('skills')}
                className="hover:text-[#202124] hover:underline"
              >
                Skills
              </button>
              <button
                type="button"
                onClick={() => handleTabChange('experience')}
                className="hover:text-[#202124] hover:underline"
              >
                Experience
              </button>
              <a
                href={PERSONAL.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#202124] hover:underline"
              >
                GitHub
              </a>
              <a
                href={PERSONAL.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#202124] hover:underline"
              >
                LinkedIn
              </a>
              <a href={`mailto:${PERSONAL.email}`} className="hover:text-[#202124] hover:underline">
                Email
              </a>
            </div>
            <span>&copy; {new Date().getFullYear()} Akinade Shalom Eniola</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
