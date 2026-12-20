export type Principle = { num: string; title: string; body: string };

export type ProjectSignature = "terminal" | "mail";

export type ProjectSpec = { label: string; value: string };

export type Project = {
  idx: string;
  name: string;
  status: string;
  summary: string;
  desc: string;
  highlights: string[];
  specs: ProjectSpec[];
  tags: string[];
  liveUrl?: string;
  signature: ProjectSignature;
};

export type FocusCard = { icon: string; title: string; body: string };

export type TechLink = { label: string; href: string };

export type TechCategory = { title: string; pills: string[] };

export type ContactLink = { label: string; value: string; href: string };
