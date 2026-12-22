export type ProjectStatus = 'Live' | 'Open source' | 'WIP'

export interface Project {
  number: string
  title: string
  description: string
  year: string
  status: ProjectStatus
  category: string
  url?: string
}

export const projects: Project[] = [
  {
    number: '01',
    title: 'AI 2027 On Track',
    description: 'A sourced scorecard that checks 24 dated milestones of the AI 2027 scenario against the public record.',
    year: '2026',
    status: 'Live',
    category: 'RESEARCH',
    url: 'https://sarang-cmd.github.io/ai-2027-on-track/',
  },
  {
    number: '02',
    title: 'Tally HL Study Dashboard',
    description: 'An IB study hub that keeps HL coursework and study plans in one calm place.',
    year: '2026',
    status: 'Live',
    category: 'LEARNING',
    url: 'https://ib-study-hub-7pt.pages.dev',
  },
  {
    number: '03',
    title: 'LM Subs',
    description: 'Synchronized captions and transcripts for Google NotebookLM Video and Audio Overviews.',
    year: '2026',
    status: 'Open source',
    category: 'ACCESSIBILITY',
    url: 'https://github.com/sarang-cmd/lm-subs',
  },
  {
    number: '04',
    title: 'ByTune',
    description: 'A free, open-source Spotify alternative for Windows and macOS. Live at bytune.space.',
    year: '2026',
    status: 'Open source',
    category: 'MUSIC',
    url: 'https://github.com/rishiteja21/ByTune',
  },
  {
    number: '05',
    title: 'OneTap',
    description: 'A private build in progress. More details when it ships.',
    year: '2026',
    status: 'WIP',
    category: 'TOOLS',
  },
  {
    number: '06',
    title: 'freebuff-stats',
    description: 'A nightly single-page ledger of my Freebuff activity.',
    year: '2026',
    status: 'Live',
    category: 'DATA',
    url: 'https://sarang-cmd.github.io/freebuff-stats/',
  },
  {
    number: '07',
    title: 'Dresden Old Town Walk',
    description: 'An interactive walk through Dresden’s old town.',
    year: '2026',
    status: 'Live',
    category: '3D / WEB',
    url: 'https://dresden-old-town-walk.pages.dev',
  },
  {
    number: '08',
    title: 'Dresden City Guide',
    description: 'An interactive Dresden visitor guide with a hand-drawn map, walking routes, food and events.',
    year: '2026',
    status: 'Live',
    category: '3D / WEB',
    url: 'https://dresden-city-guide.pages.dev/',
  },
  {
    number: '09',
    title: 'Space 3D Prompt Collection',
    description: '30 ready-to-paste prompts for space-style 3D visualizations.',
    year: '2026',
    status: 'Live',
    category: 'PROMPTS',
    url: 'https://sarang-cmd.github.io/space-3d-prompt-collection/',
  },
  {
    number: '10',
    title: 'ui-lab',
    description: 'A dashboard of my Freebuff UI demos, with the prompts and workflow behind each one.',
    year: '2026',
    status: 'Live',
    category: 'DESIGN',
    url: 'https://sarang-cmd.github.io/ui-lab',
  },
  {
    number: '11',
    title: 'sarang.md',
    description: 'An IB Mathematics AA HL/SL study space with lessons, practice questions and mark schemes.',
    year: '2026',
    status: 'Live',
    category: 'LEARNING',
    url: 'https://sarang-cmd.github.io/sarang.md/',
  },
  {
    number: '12',
    title: 'Road to CS336',
    description: 'My self-study roadmap for learning about language models, following Stanford CS336.',
    year: '2026',
    status: 'Live',
    category: 'AI / ML',
    url: 'https://sarang-cmd.github.io/road-to-cs336/',
  },
  {
    number: '13',
    title: 'Study With Sarang',
    description: 'A calm focus studio for students with ambient sound, a goal-first timer and mindful breaks.',
    year: '2026',
    status: 'Live',
    category: 'FOCUS',
    url: 'https://sarang-cmd.github.io/study-with-sarang/',
  },
]

export interface TimelineItem {
  when: string
  text: string
  accent: 'yellow' | 'coral' | 'blue' | 'green'
}

export const timeline: TimelineItem[] = [
  { when: 'Age 7', text: 'Wrote my first lines of code.', accent: 'yellow' },
  { when: 'Then', text: 'Moved to Dresden, Germany.', accent: 'coral' },
  { when: '2026', text: 'Built Tally, ByTune, OneTap and more.', accent: 'blue' },
  { when: 'December 2026', text: 'Published the AI 2027 milestone audit paper.', accent: 'green' },
]

export interface NowItem {
  label: string
  text: string
  icon: 'study' | 'build' | 'learn'
  accent: 'yellow' | 'coral' | 'blue' | 'green'
}

export const nowItems: NowItem[] = [
  { label: 'Studying', text: 'IB DP Year 1 at Dresden International School.', icon: 'study', accent: 'yellow' },
  { label: 'Building', text: 'OneTap, Tally and this site.', icon: 'build', accent: 'coral' },
  { label: 'Learning', text: 'Deep learning: linear algebra, backpropagation and transformers. Also curious about aerospace.', icon: 'learn', accent: 'blue' },
]

export const interests: string[] = [
  'F1 (since 2024)',
  'Cricket — wicketkeeper and batsman',
  'Badminton',
  'Gym',
  'Sim racing',
  'DJing with Mixxx',
  'Cubing',
  'LEGO',
  'High-protein vegetarian cooking',
]

export interface ResearchLink {
  label: string
  href: string
  icon: 'alphaxiv' | 'pdf' | 'github'
  primary?: boolean
}

export interface Research {
  title: string
  author: string
  role: string
  date: string
  score: number
  scoreMax: number
  summary: string
  scoreNote: { label: string; value: string }[]
  links: ResearchLink[]
  disclosure: string
}

export const research: Research = {
  title: 'How on Track Is the World to AI 2027? A Sourced Milestone Audit of the AI 2027 Scenario Against the Public Record, December 2026',
  author: 'Sarang Batra',
  role: 'Independent researcher',
  date: 'December 2026',
  score: 60,
  scoreMax: 100,
  summary: '24 dated milestones from the AI 2027 scenario checked against the public record. Its thesis: the core of the scenario is on track and the world around it is behind.',
  scoreNote: [
    { label: 'Core trajectory', value: '69/100' },
    { label: 'World around it', value: '53/100' },
  ],
  links: [
    { label: 'Read on alphaXiv', href: 'https://www.alphaxiv.org/abs/2612.ai-2027-milestone-audit-december-2026', icon: 'alphaxiv', primary: true },
    { label: 'PDF', href: 'https://sarang-cmd.github.io/ai-2027-on-track/paper/paper.pdf', icon: 'pdf' },
    { label: 'GitHub', href: 'https://github.com/sarang-cmd/ai-2027-on-track', icon: 'github' },
  ],
  disclosure: 'Written with AI, with Sarang as author, as disclosed in the paper.',
}

export type SocialIconName = 'github' | 'linkedin' | 'instagram' | 'x' | 'reddit' | 'linktree' | 'email'
export type Accent = 'yellow' | 'blue' | 'pink' | 'green'

export interface SocialLink {
  name: string
  detail: string
  href: string
  icon: SocialIconName
  accent: Accent
  external: boolean
}

export const socials: SocialLink[] = [
  { name: 'GitHub', detail: 'See what I’m building', href: 'https://github.com/sarang-cmd', icon: 'github', accent: 'yellow', external: true },
  { name: 'LinkedIn', detail: 'Connect with me', href: 'https://linkedin.com/in/sarang-batra', icon: 'linkedin', accent: 'blue', external: true },
  { name: 'Instagram', detail: 'Find me here', href: 'https://instagram.com/sarangde.v', icon: 'instagram', accent: 'pink', external: true },
  { name: 'X', detail: 'Short posts as @sarangcmd', href: 'https://x.com/sarangcmd', icon: 'x', accent: 'green', external: true },
  { name: 'Reddit', detail: 'u/sar_razor', href: 'https://reddit.com/u/sar_razor', icon: 'reddit', accent: 'yellow', external: true },
  { name: 'Linktree', detail: 'All my links', href: 'https://linktr.ee/sarangbatra', icon: 'linktree', accent: 'blue', external: true },
  { name: 'Email', detail: 'sarang.cmd@gmail.com', href: 'mailto:sarang.cmd@gmail.com', icon: 'email', accent: 'green', external: false },
]
