import data from './portfolio.json';

export type PillColor = 'y' | 'b' | 'g' | 'v' | 'r';

export interface Link { label: string; url: string | null; }
export interface Logo { image?: string | null; monogram?: string; color: PillColor; }

export interface Profile {
  name: string; role: string; city: string; timeZone: string;
  intro: string; photo: string; photoAlt: string;
  siteUrl?: string | null;
}
export interface Links { email: string; github: Link; linkedin: Link; resume: Link; }

export interface TimelineNote { type: string; color: PillColor; text: string; }
export interface TimelineProject { name: string; timing: string | null; color: PillColor; }
export interface TimelineEntry {
  id: string; color: PillColor; logo: Logo;
  org: string;
  subtitle: string;
  dateLabel: string;
  dateLabelEnd?: string;
  panelTitle: string;
  panelMeta: string;
  notes: TimelineNote[];
  projects?: TimelineProject[];
}

export interface SkillGroup { label: string; items: string[]; }

export interface Project {
  id: string; num: string; title: string;
  tag?: string; color: PillColor;
  points: string[];
  overview: string;
  did?: string[];
  diagram?: string[];
  highlightIndex?: number;
  result?: string;
  stack?: { name: string; color: PillColor }[];
  todo?: string | null;
  wip?: boolean;
  links?: Link[];
}
export interface WorkGroup {
  id: string; company: string; subtitle: string; logo: Logo; projects: Project[];
}
export interface Portfolio {
  meta: { title: string; description: string; updated: string };
  profile: Profile; links: Links;
  nav: { id: string; label: string }[];
  about: string[];
  timeline: TimelineEntry[];
  skills: SkillGroup[];
  work: WorkGroup[];
  card: { label: string; skills: string[]; projects: string[] };
  contact: { heading: string };
  footer: { text: string };
}
export const PORTFOLIO: Portfolio = data as Portfolio;
export const RESUME_FILE_NAME = (PORTFOLIO.links.resume.url || 'resume.pdf').split('/').pop() || 'resume.pdf';
