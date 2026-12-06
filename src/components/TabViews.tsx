import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, GitBranch, Mail, Phone } from 'lucide-react';
import {
  ABOUT_INTERESTS,
  CAPABILITIES,
  JOURNEY_STEPS,
  PERSONAL,
  PROJECTS,
  RECOGNITION_ITEMS,
  SKILL_GROUPS,
  type ProjectItem,
} from '../data/portfolio';

export function ProjectsTabView({ query }: { query: string }) {
  const [filter, setFilter] = useState<'all' | 'live' | 'dev' | 'hackathon'>('all');

  const normalizedQuery = query.trim().toLowerCase();
  const isDefaultQuery =
    !normalizedQuery ||
    normalizedQuery === 'shalom akinade eniola' ||
    normalizedQuery === 'projects' ||
    normalizedQuery === 'project';

  const filteredProjects = PROJECTS.filter((p) => {
    const matchesStatus =
      filter === 'all' ||
      (filter === 'live' && p.statusTone === 'success') ||
      (filter === 'dev' && p.statusTone === 'development') ||
      (filter === 'hackathon' && p.statusTone === 'hackathon');

    if (!matchesStatus) return false;
    if (isDefaultQuery) return true;

    const haystack = [
      p.title,
      p.category,
      p.status,
      p.role,
      p.summary,
      p.architectureNote,
      p.recognitionTag,
      ...(p.highlights ?? []),
      ...(p.subComponents?.flatMap((s) => [s.name, s.role, ...s.points]) ?? []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });

  const getStatusTextClass = (tone: ProjectItem['statusTone']) => {
    if (tone === 'success') return 'text-[#137333]';
    if (tone === 'development') return 'text-[#B06000]';
    return 'text-[#1A73E8]';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DADCE0] pb-4">
        <p className="text-xs text-[#5F6368]">
          Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
        </p>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F1F3F4] p-1">
          {(
            [
              { id: 'all', label: 'All (8)' },
              { id: 'live', label: 'Live' },
              { id: 'dev', label: 'In Development' },
              { id: 'hackathon', label: 'Hackathons' },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                filter === btn.id
                  ? 'bg-[#FFFFFF] text-[#1A73E8] shadow-xs'
                  : 'text-[#5F6368] hover:text-[#202124]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="rounded-lg border border-[#DADCE0] bg-[#F8F9FA] p-6 text-sm text-[#5F6368]">
          No projects matched &ldquo;{query}&rdquo; under the selected filter.{' '}
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="font-medium text-[#1A73E8] hover:underline"
          >
            Show all projects
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#DADCE0]">
          {filteredProjects.map((project) => (
            <article key={project.id} className="py-5 first:pt-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5F6368]">
                <span className={`font-semibold ${getStatusTextClass(project.statusTone)}`}>
                  {project.status}
                </span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                {project.role && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#202124]">{project.role}</span>
                  </>
                )}
                {project.launchNote && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{project.launchNote}</span>
                  </>
                )}
                {project.tractionNote && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#202124]">{project.tractionNote}</span>
                  </>
                )}
                {project.recognitionTag && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#1A73E8]">{project.recognitionTag}</span>
                  </>
                )}
              </div>

              <div className="mt-1">
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[20px] font-medium text-[#1A73E8] hover:underline"
                  >
                    <span>{project.title}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <h3 className="text-[20px] font-medium text-[#202124]">{project.title}</h3>
                )}
              </div>

              {project.url && (
                <div className="mt-0.5 truncate text-xs text-[#5F6368]">{project.url}</div>
              )}

              {project.tagline && (
                <p className="mt-1 text-xs italic text-[#5F6368]">&ldquo;{project.tagline}&rdquo;</p>
              )}

              <p className="mt-2 text-sm leading-relaxed text-[#4D5156]">{project.summary}</p>

              {project.subComponents && (
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.subComponents.map((sub) => (
                    <div
                      key={sub.name}
                      className="rounded-lg border border-[#DADCE0] bg-[#F8F9FA] p-3.5"
                    >
                      <div className="text-sm font-semibold text-[#202124]">{sub.name}</div>
                      <div className="text-xs font-medium text-[#1A73E8]">{sub.role}</div>
                      <ul className="mt-1.5 space-y-1 text-xs text-[#5F6368]">
                        {sub.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-1.5">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#4285F4]"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {project.highlights && (
                <ul className="mt-3 space-y-1 text-xs leading-relaxed text-[#5F6368]">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34A853]"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}

              {project.architectureNote && (
                <p className="mt-2 text-xs text-[#5F6368]">{project.architectureNote}</p>
              )}

              {(project.url || project.githubUrl) && (
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-medium">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#1A73E8] hover:underline"
                    >
                      <span>{project.ctaLabel ?? 'View Live Project'}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#202124] hover:text-[#1A73E8] hover:underline"
                    >
                      <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export function AboutTabView() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [topic, setTopic] = useState('Product Collaboration');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback via mailto link
    }
  };

  const handleComposeMailto = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `${topic}${senderName.trim() ? ` — from ${senderName.trim()}` : ''}`
    );
    const body = encodeURIComponent(
      `${message.trim() || 'Hi Shalom, I would like to connect regarding a project.'}\n\n${
        senderName.trim() ? `— ${senderName.trim()}` : ''
      }`
    );
    window.location.href = `mailto:${PERSONAL.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-[#DADCE0] bg-[#FFFFFF] p-5 sm:p-6">
        <div className="text-xs font-medium text-[#5F6368]">
          akinade-shalom-eniola.vercel.app › about
        </div>
        <h2 className="mt-1 font-display text-2xl font-semibold text-[#202124]">
          About Shalom Akinade Eniola
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#202124] sm:text-[15px]">
          {PERSONAL.intro}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#DADCE0] pt-4 sm:grid-cols-2">
          <div>
            <div className="text-xs font-semibold text-[#1A73E8]">Academic Foundation</div>
            <p className="mt-1 text-sm text-[#5F6368]">
              19-year-old Computer Science student at the Federal University of Lafia (FULAFIA), Nigeria.
            </p>
          </div>
          <div>
            <div className="text-xs font-semibold text-[#34A853]">Core Philosophy</div>
            <p className="mt-1 text-sm text-[#5F6368]">
              Actively building and shipping real digital products—not just practicing syntax.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-lg font-medium text-[#202124]">Technical Interests &amp; Focus Areas</h3>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ABOUT_INTERESTS.map((interest) => (
            <div
              key={interest.index}
              className="rounded-lg border border-[#DADCE0] bg-[#FFFFFF] p-4"
            >
              <div className="text-xs font-medium text-[#5F6368] tabular-nums">{interest.index}</div>
              <div className="mt-1 text-sm font-semibold text-[#202124]">{interest.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-[#5F6368]">{interest.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="contact-section"
        className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] p-5 sm:p-6"
      >
        <h3 className="font-display text-xl font-semibold text-[#202124]">
          Contact &amp; Direct Inquiry
        </h3>
        <p className="mt-1 text-sm text-[#5F6368]">
          Available for meaningful software builds, product engineering, and technical collaboration.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-[#DADCE0] bg-[#FFFFFF] p-3.5">
            <a
              href={`mailto:${PERSONAL.email}`}
              className="inline-flex min-w-0 items-center gap-2 text-sm font-medium text-[#1A73E8] hover:underline"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#EA4335]" aria-hidden="true" />
              <span className="truncate">{PERSONAL.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex shrink-0 items-center gap-1 rounded border border-[#DADCE0] px-2.5 py-1 text-xs font-medium text-[#202124] hover:bg-[#F1F3F4]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#34A853]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#5F6368]" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <a
            href={PERSONAL.phoneHref}
            className="flex items-center gap-2 rounded-lg border border-[#DADCE0] bg-[#FFFFFF] p-3.5 text-sm font-medium text-[#202124] tabular-nums hover:text-[#1A73E8] hover:underline"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#34A853]" aria-hidden="true" />
            <span>{PERSONAL.phoneDisplay}</span>
          </a>
        </div>

        <form onSubmit={handleComposeMailto} className="mt-5 space-y-3 border-t border-[#DADCE0] pt-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="serp-contact-name" className="block text-xs font-medium text-[#5F6368]">
                Your Name
              </label>
              <input
                id="serp-contact-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your name"
                className="mt-1 w-full rounded-lg border border-[#DADCE0] bg-[#FFFFFF] px-3 py-2 text-sm text-[#202124] focus:border-[#4285F4] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="serp-contact-topic" className="block text-xs font-medium text-[#5F6368]">
                Topic
              </label>
              <select
                id="serp-contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#DADCE0] bg-[#FFFFFF] px-3 py-2 text-sm text-[#202124] focus:border-[#4285F4] focus:outline-none"
              >
                <option value="Product Collaboration">Product Collaboration</option>
                <option value="Full-Stack Development">Full-Stack Development</option>
                <option value="AI Engineering">AI Engineering</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="serp-contact-msg" className="block text-xs font-medium text-[#5F6368]">
              Brief Message
            </label>
            <textarea
              id="serp-contact-msg"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell Shalom about what you are building..."
              className="mt-1 w-full rounded-lg border border-[#DADCE0] bg-[#FFFFFF] px-3 py-2 text-sm text-[#202124] focus:border-[#4285F4] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#1A73E8] px-5 py-2 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#1558D6]"
          >
            <span>Open Draft in Email Client</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </section>
    </div>
  );
}

export function SkillsTabView({ onSelectSkill }: { onSelectSkill: (skill: string) => void }) {
  const [groupFilter, setGroupFilter] = useState<string>('All');

  const visibleGroups =
    groupFilter === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.group === groupFilter);

  return (
    <div className="space-y-8">
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DADCE0] pb-4">
          <h2 className="font-display text-xl font-semibold text-[#202124]">
            Technologies &amp; Databases
          </h2>

          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F1F3F4] p-1">
            {['All', ...SKILL_GROUPS.map((g) => g.group)].map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setGroupFilter(name)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  groupFilter === name
                    ? 'bg-[#FFFFFF] text-[#1A73E8] shadow-xs'
                    : 'text-[#5F6368] hover:text-[#202124]'
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {visibleGroups.map((group) => (
            <div key={group.group} className="rounded-xl border border-[#DADCE0] bg-[#FFFFFF] p-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-[#202124]">{group.group}</h3>
                <span className="text-xs text-[#5F6368] tabular-nums">
                  {group.items.length} {group.items.length === 1 ? 'tool' : 'tools'}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#5F6368]">{group.summary}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => onSelectSkill(item)}
                    className="rounded-md border border-[#DADCE0] bg-[#F8F9FA] px-3 py-1.5 text-xs font-medium text-[#202124] transition-colors hover:border-[#4285F4] hover:bg-[#E8F0FE] hover:text-[#1A73E8]"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-lg font-medium text-[#202124]">Engineering Capabilities</h3>
        <div className="mt-3 divide-y divide-[#DADCE0] rounded-xl border border-[#DADCE0] bg-[#FFFFFF]">
          {CAPABILITIES.map((cap) => (
            <div key={cap.num} className="grid grid-cols-1 gap-1 p-4 sm:grid-cols-12 sm:gap-4">
              <div className="text-xs font-semibold text-[#4285F4] tabular-nums sm:col-span-1">
                {cap.num}
              </div>
              <div className="text-sm font-semibold text-[#202124] sm:col-span-4">{cap.title}</div>
              <p className="text-xs leading-relaxed text-[#5F6368] sm:col-span-7">{cap.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function ExperienceTabView() {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="font-display text-xl font-semibold text-[#202124]">
          Recognition &amp; Hackathons
        </h2>
        <div className="mt-3 space-y-3">
          {RECOGNITION_ITEMS.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-[#DADCE0] bg-[#FFFFFF] p-5"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5F6368]">
                <span className="font-semibold text-[#137333]">{item.badge}</span>
                <span aria-hidden="true">·</span>
                <span>{item.context}</span>
              </div>
              <h3 className="mt-1 text-lg font-medium text-[#202124]">{item.heading}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4D5156]">{item.description}</p>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#1A73E8] hover:underline"
                >
                  <span>{item.linkLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </article>
          ))}

          {/* PayLens Hackathon Entry */}
          <article className="rounded-xl border border-[#DADCE0] bg-[#FFFFFF] p-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5F6368]">
              <span className="font-semibold text-[#1A73E8]">PayPal Hackathon Project</span>
              <span aria-hidden="true">·</span>
              <span>Fintech | AI</span>
            </div>
            <h3 className="mt-1 text-lg font-medium text-[#202124]">
              PayLens — &ldquo;Recovery starts with clarity.&rdquo;
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#4D5156]">
              PayLens is a PayPal Hackathon entry built around fintech and AI under the tagline &ldquo;Recovery starts with clarity.&rdquo;
            </p>
          </article>
        </div>
      </section>

      <section>
        <h2 className="font-display text-xl font-semibold text-[#202124]">
          Builder &amp; Academic Journey
        </h2>
        <div className="mt-3 divide-y divide-[#DADCE0] rounded-xl border border-[#DADCE0] bg-[#FFFFFF]">
          {JOURNEY_STEPS.map((step) => (
            <div key={step.step} className="p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5F6368]">
                <span className="font-semibold text-[#4285F4] tabular-nums">{step.step}</span>
                <span aria-hidden="true">·</span>
                <span>{step.subtitle}</span>
              </div>
              <h3 className="mt-1 text-base font-semibold text-[#202124]">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#5F6368]">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
