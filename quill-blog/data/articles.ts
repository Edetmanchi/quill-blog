export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  readingTime: number;
};

export const articles: Article[] = [
  { id: "a1", slug: "postgres-indexes-we-regret", title: "The Postgres indexes we regret adding", excerpt: "Six months of write amplification taught us that not every slow query needs an index.", category: "engineering", author: "Dana Okafor", publishedAt: "2024-09-12", readingTime: 8 },
  { id: "a2", slug: "typescript-strict-migration", title: "Turning on strict mode in a 400k line codebase", excerpt: "How we flipped strict: true one directory at a time without freezing feature work.", category: "engineering", author: "Marco Lindqvist", publishedAt: "2024-08-30", readingTime: 11 },
  { id: "a3", slug: "rewriting-the-editor", title: "Why we rewrote the editor (twice)", excerpt: "The first rewrite fixed performance. The second one fixed the first rewrite.", category: "engineering", author: "Priya Raman", publishedAt: "2024-07-18", readingTime: 9 },
  { id: "a4", slug: "flaky-tests-budget", title: "Giving flaky tests a budget", excerpt: "We stopped trying to fix every flaky test and started tracking them like tech debt.", category: "engineering", author: "Dana Okafor", publishedAt: "2024-06-02", readingTime: 6 },

  { id: "b1", slug: "designing-empty-states", title: "Empty states are onboarding", excerpt: "The first screen a new user sees is usually the one we spend the least time on.", category: "design", author: "Lena Hoffmann", publishedAt: "2024-09-05", readingTime: 5 },
  { id: "b2", slug: "color-tokens-dark-mode", title: "Color tokens that survive dark mode", excerpt: "Naming colors by intent instead of value saved us from a hundred one-off overrides.", category: "design", author: "Tomás Ibarra", publishedAt: "2024-08-14", readingTime: 7 },
  { id: "b3", slug: "type-scale-audit", title: "Auditing our type scale", excerpt: "We had 23 font sizes in production. Now we have 7.", category: "design", author: "Lena Hoffmann", publishedAt: "2024-07-01", readingTime: 4 },
  { id: "b4", slug: "prototyping-in-code", title: "Prototyping in code, not Figma", excerpt: "For interaction-heavy features the fastest prototype is a throwaway branch.", category: "design", author: "Yuki Tanaka", publishedAt: "2024-05-20", readingTime: 6 },
  { id: "b5", slug: "accessible-focus-rings", title: "Focus rings people don't hate", excerpt: "We removed outline: none from 140 components and nobody complained.", category: "design", author: "Yuki Tanaka", publishedAt: "2024-05-02", readingTime: 5 },
  { id: "b6", slug: "icon-system-rebuild", title: "Rebuilding our icon system from 600 SVGs", excerpt: "One grid, two stroke weights and a lot of deleting.", category: "design", author: "Tomás Ibarra", publishedAt: "2024-04-18", readingTime: 7 },
  { id: "b7", slug: "motion-guidelines", title: "Motion guidelines for a calm interface", excerpt: "Every animation now has to answer one question: what changed?", category: "design", author: "Lena Hoffmann", publishedAt: "2024-04-03", readingTime: 6 },
  { id: "b8", slug: "design-crit-format", title: "A design crit format that fits in 30 minutes", excerpt: "Silent review first, then talk. It changed who speaks up.", category: "design", author: "Nadia Petrova", publishedAt: "2024-03-21", readingTime: 4 },
  { id: "b9", slug: "settings-page-redesign", title: "Nobody reads the settings page", excerpt: "So we redesigned it for the people who search it instead.", category: "design", author: "Yuki Tanaka", publishedAt: "2024-03-07", readingTime: 6 },
  { id: "b10", slug: "illustration-style", title: "Finding an illustration style we could keep", excerpt: "Three illustrators, one shared constraint sheet.", category: "design", author: "Nadia Petrova", publishedAt: "2024-02-15", readingTime: 5 },

  { id: "c1", slug: "killing-a-feature", title: "How we killed a feature people liked", excerpt: "Usage was fine. Maintenance cost was not. Here's how we told customers.", category: "product", author: "Sam Whitfield", publishedAt: "2024-09-09", readingTime: 7 },
  { id: "c2", slug: "roadmap-without-dates", title: "A roadmap without dates", excerpt: "Now, next, later — and why sales hated it for exactly one quarter.", category: "product", author: "Amara Nwosu", publishedAt: "2024-08-03", readingTime: 5 },
  { id: "c3", slug: "pricing-page-experiments", title: "Four pricing page experiments that failed", excerpt: "And the one boring change that actually moved conversion.", category: "product", author: "Sam Whitfield", publishedAt: "2024-06-27", readingTime: 8 },
  { id: "c4", slug: "user-interviews-at-scale", title: "Running user interviews at scale", excerpt: "Templates, recordings and a shared tagging system across five PMs.", category: "product", author: "Amara Nwosu", publishedAt: "2024-05-11", readingTime: 6 },
  { id: "c5", slug: "onboarding-checklist-metrics", title: "The onboarding checklist that lied to us", excerpt: "Completion went up. Retention didn't. We were measuring the wrong step.", category: "product", author: "Sam Whitfield", publishedAt: "2024-04-22", readingTime: 7 },
  { id: "c6", slug: "saying-no-to-enterprise", title: "Saying no to a big enterprise request", excerpt: "The deal was worth a lot. The feature would have cost more.", category: "product", author: "Amara Nwosu", publishedAt: "2024-03-30", readingTime: 6 },

  { id: "d1", slug: "preview-deploys-per-pr", title: "Preview deploys for every pull request", excerpt: "Reviewers click a link instead of pulling a branch. Review time dropped by a third.", category: "devops", author: "Ravi Menon", publishedAt: "2024-09-15", readingTime: 6 },
  { id: "d2", slug: "terraform-state-split", title: "Splitting one Terraform state into twelve", excerpt: "A single plan took nine minutes. Here's how we carved it up safely.", category: "devops", author: "Ines Duarte", publishedAt: "2024-08-21", readingTime: 10 },
  { id: "d3", slug: "on-call-without-burnout", title: "On-call without burnout", excerpt: "Fewer alerts, clearer runbooks and a rotation people don't dread.", category: "devops", author: "Ravi Menon", publishedAt: "2024-07-09", readingTime: 7 },
  { id: "d4", slug: "ci-cache-hit-rate", title: "Our CI cache hit rate was 12%", excerpt: "Lockfile churn, Docker layer order and one misconfigured key.", category: "devops", author: "Ines Duarte", publishedAt: "2024-06-14", readingTime: 5 },
  { id: "d5", slug: "secrets-rotation", title: "Rotating every secret in one weekend", excerpt: "A leaked token forced our hand. Here's the playbook we wish we had.", category: "devops", author: "Ravi Menon", publishedAt: "2024-05-28", readingTime: 9 },
  { id: "d6", slug: "edge-caching-mistakes", title: "Three edge caching mistakes we shipped", excerpt: "Including the one that served a logged-in page to everyone for 40 seconds.", category: "devops", author: "Ines Duarte", publishedAt: "2024-05-06", readingTime: 6 },
  { id: "d7", slug: "staging-is-dead", title: "We deleted our staging environment", excerpt: "Preview deploys and feature flags covered 95% of what staging did.", category: "devops", author: "Kofi Mensah", publishedAt: "2024-04-11", readingTime: 7 },
  { id: "d8", slug: "log-volume-costs", title: "Cutting log volume by 70%", excerpt: "Most of our logs were debug lines nobody had read since 2021.", category: "devops", author: "Kofi Mensah", publishedAt: "2024-03-19", readingTime: 5 },

  { id: "e1", slug: "writing-culture", title: "Building a writing culture on a remote team", excerpt: "Docs before meetings, and meetings only when the doc isn't enough.", category: "culture", author: "Grace Liu", publishedAt: "2024-09-01", readingTime: 6 },
  { id: "e2", slug: "first-90-days", title: "What we changed about the first 90 days", excerpt: "New hires now ship to production in week one. Here's the checklist.", category: "culture", author: "Omar Haddad", publishedAt: "2024-07-25", readingTime: 5 },
  { id: "e3", slug: "blameless-postmortems", title: "Postmortems that are actually blameless", excerpt: "Language matters more than templates.", category: "culture", author: "Grace Liu", publishedAt: "2024-06-08", readingTime: 4 },
  { id: "e4", slug: "four-day-week-trial", title: "Our four-day week trial, six months in", excerpt: "Output held steady. Calendar hygiene did not, at first.", category: "culture", author: "Omar Haddad", publishedAt: "2024-04-30", readingTime: 9 },
  { id: "e5", slug: "async-standups", title: "Async standups, one year later", excerpt: "We kept them. We also kept one live call on Mondays.", category: "culture", author: "Grace Liu", publishedAt: "2024-03-12", readingTime: 5 },
];
