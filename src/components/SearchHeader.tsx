import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Briefcase, Code2, Cpu, Mail, Search, User, X } from 'lucide-react';
import { AUTOCOMPLETE_SUGGESTIONS, type SearchTab } from '../data/portfolio';

interface SearchHeaderProps {
  query: string;
  activeTab: SearchTab;
  onQueryChange: (nextQuery: string) => void;
  onSubmitSearch: (nextQuery: string) => void;
  onTabChange: (tab: SearchTab) => void;
  onResetAll: () => void;
  onJumpToContact: () => void;
}

const TABS: { id: SearchTab; label: string; icon: typeof Search }[] = [
  { id: 'all', label: 'All', icon: Search },
  { id: 'projects', label: 'Projects', icon: Code2 },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'experience', label: 'Experience', icon: Briefcase },
];

const LOGO_LETTERS = [
  { char: 'S', color: '#4285F4' },
  { char: 'H', color: '#EA4335' },
  { char: 'A', color: '#FBBC05' },
  { char: 'L', color: '#4285F4' },
  { char: 'O', color: '#34A853' },
  { char: 'M', color: '#EA4335' },
];

export function SearchHeader({
  query,
  activeTab,
  onQueryChange,
  onSubmitSearch,
  onTabChange,
  onResetAll,
  onJumpToContact,
}: SearchHeaderProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredSuggestions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return AUTOCOMPLETE_SUGGESTIONS.slice(0, 8);
    const startsWith = AUTOCOMPLETE_SUGGESTIONS.filter((s) =>
      s.toLowerCase().startsWith(trimmed)
    );
    const contains = AUTOCOMPLETE_SUGGESTIONS.filter(
      (s) => !s.toLowerCase().startsWith(trimmed) && s.toLowerCase().includes(trimmed)
    );
    const combined = [...startsWith, ...contains];
    if (combined.length === 0) return AUTOCOMPLETE_SUGGESTIONS.slice(0, 6);
    return combined.slice(0, 8);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsFocused(false);
        setHighlightedIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (highlightedIndex >= 0 && filteredSuggestions[highlightedIndex]) {
      onSubmitSearch(filteredSuggestions[highlightedIndex]);
    } else {
      onSubmitSearch(query);
    }
    setIsFocused(false);
    setHighlightedIndex(-1);
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!isFocused && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setIsFocused(true);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        prev < filteredSuggestions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) =>
        prev > 0 ? prev - 1 : filteredSuggestions.length - 1
      );
    } else if (e.key === 'Escape') {
      setIsFocused(false);
      setHighlightedIndex(-1);
    }
  };

  const handleSelectSuggestion = (suggestion: string) => {
    onSubmitSearch(suggestion);
    setIsFocused(false);
    setHighlightedIndex(-1);
    inputRef.current?.blur();
  };

  const handleClear = () => {
    onQueryChange('');
    setIsFocused(true);
    setHighlightedIndex(-1);
    inputRef.current?.focus();
  };

  return (
    <header className="z-40 border-b border-[#DADCE0] bg-[#FFFFFF] md:sticky md:top-0">
      <div className="mx-auto max-w-[1280px] px-4 pt-3 sm:px-6 lg:px-8 lg:pt-5">
        {/* Top Row: Logo + Search Bar + Contact Action */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
          <div className="flex flex-1 flex-col gap-3 md:flex-row md:items-center md:gap-7">
            {/* Mobile Top Mini Row: Logo + Quick Contact */}
            <div className="flex items-center justify-between md:block">
              <button
                type="button"
                onClick={onResetAll}
                aria-label="Reset search to Shalom Akinade Eniola"
                className="inline-flex shrink-0 cursor-pointer items-baseline font-display text-[22px] font-bold tracking-tight whitespace-nowrap focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4285F4] sm:text-[26px]"
              >
                {LOGO_LETTERS.map((letter, idx) => (
                  <span key={`${letter.char}-${idx}`} style={{ color: letter.color }}>
                    {letter.char}
                  </span>
                ))}
              </button>

              <button
                type="button"
                onClick={onJumpToContact}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#DADCE0] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#1A73E8] whitespace-nowrap transition-colors hover:bg-[#F8F9FA] md:hidden"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Contact</span>
              </button>
            </div>

            {/* Search Input + Autocomplete */}
            <div ref={wrapperRef} className="relative w-full max-w-[690px]">
              <form
                onSubmit={handleFormSubmit}
                role="search"
                aria-label="Search Shalom Akinade Eniola portfolio"
                className={`flex h-11 w-full items-center border border-[#DADCE0] bg-[#FFFFFF] px-4 transition-shadow ${
                  isFocused
                    ? 'rounded-t-[22px] rounded-b-none border-b-[#DADCE0] shadow-[0_2px_8px_rgba(32,33,36,0.16)]'
                    : 'rounded-full shadow-[0_1px_4px_rgba(32,33,36,0.1)] hover:shadow-[0_2px_6px_rgba(32,33,36,0.16)]'
                }`}
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onFocus={() => setIsFocused(true)}
                  onChange={(e) => {
                    onQueryChange(e.target.value);
                    setIsFocused(true);
                    setHighlightedIndex(-1);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Search Shalom's skills, projects, Python, React, contact..."
                  aria-label="Search portfolio"
                  aria-autocomplete="list"
                  aria-expanded={isFocused}
                  aria-controls="portfolio-search-suggestions"
                  className="min-w-0 flex-1 bg-transparent text-[15px] text-[#202124] placeholder:text-[#5F6368] focus:outline-none"
                />

                {query && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear search"
                    className="mr-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#5F6368] transition-colors hover:bg-[#F1F3F4] hover:text-[#202124] focus-visible:outline-2 focus-visible:outline-[#4285F4]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}

                <span className="mx-2 h-6 w-px shrink-0 bg-[#DADCE0]" aria-hidden="true" />

                <button
                  type="submit"
                  aria-label="Search"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#4285F4] transition-colors hover:bg-[#E8F0FE] focus-visible:outline-2 focus-visible:outline-[#4285F4]"
                >
                  <Search className="h-[18px] w-[18px]" aria-hidden="true" />
                </button>
              </form>

              {/* Autocomplete Suggestions Dropdown */}
              {isFocused && filteredSuggestions.length > 0 && (
                <ul
                  id="portfolio-search-suggestions"
                  role="listbox"
                  aria-label="Search suggestions"
                  className="absolute right-0 left-0 z-50 overflow-hidden rounded-b-[22px] border border-t-0 border-[#DADCE0] bg-[#FFFFFF] pb-2 shadow-[0_4px_12px_rgba(32,33,36,0.16)]"
                >
                  {filteredSuggestions.map((suggestion, idx) => {
                    const isHighlighted = idx === highlightedIndex;
                    return (
                      <li key={suggestion} role="option" aria-selected={isHighlighted}>
                        <button
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => handleSelectSuggestion(suggestion)}
                          className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
                            isHighlighted
                              ? 'bg-[#F1F3F4] text-[#202124]'
                              : 'text-[#202124] hover:bg-[#F8F9FA]'
                          }`}
                        >
                          <Search
                            className="h-4 w-4 shrink-0 text-[#5F6368]"
                            aria-hidden="true"
                          />
                          <span className="truncate font-normal">{suggestion}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          {/* Desktop Right Action */}
          <div className="hidden shrink-0 items-center md:flex">
            <button
              type="button"
              onClick={onJumpToContact}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#1A73E8] px-5 py-2 text-sm font-medium text-[#FFFFFF] whitespace-nowrap transition-colors hover:bg-[#1558D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4285F4]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact Shalom</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs Row (Aligned with Search Bar on Desktop) */}
        <nav
          aria-label="Search result categories"
          className="no-scrollbar mt-2 flex items-center gap-1 overflow-x-auto md:pl-[138px]"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex min-h-[42px] shrink-0 items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#4285F4] ${
                  isActive
                    ? 'text-[#1A73E8]'
                    : 'text-[#5F6368] hover:text-[#202124]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${isActive ? 'text-[#4285F4]' : 'text-[#5F6368]'}`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-2 bottom-0 left-2 h-[3px] rounded-t-sm bg-[#4285F4]"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
