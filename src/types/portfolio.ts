export type Locale = 'en' | 'es';

export type Season = 'winter' | 'spring' | 'summer' | 'autumn';

export interface LocalizedText {
  en: string;
  es?: string;
}

export interface LocalizedList {
  en: string[];
  es?: string[];
}

export interface ProfileHighlight {
  value: string;
  label: LocalizedText;
}

export interface ProfileData {
  name: string;
  shortName: string;
  handle: string;
  siteUrl: string;
  role: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  location: LocalizedText;
  availability: {
    status: 'open' | 'limited' | 'unavailable';
    label: LocalizedText;
  };
  contact: {
    email: string;
    github: string;
    linkedin: string;
    website: string;
  };
  highlights: ProfileHighlight[];
}

export interface WorkExperience {
  id: string;
  company: string;
  companyUrl?: string;
  role: LocalizedText;
  location: LocalizedText;
  startDate: string;
  endDate: string | null;
  summary: LocalizedText;
  highlights: LocalizedList;
  technologies: string[];
}

export interface EducationEntry {
  institution: string;
  degree: LocalizedText;
  startYear: string;
  endYear: string;
  location: LocalizedText;
  details?: LocalizedText;
}

export interface CertificationEntry {
  name: string;
  issuer: string;
  year?: string;
  url?: string;
}

export interface SpokenLanguage {
  name: LocalizedText;
  level: LocalizedText;
}

export interface ExperienceData {
  work: WorkExperience[];
  education: EducationEntry[];
  certifications: CertificationEntry[];
  languages: SpokenLanguage[];
}

export interface SkillCategory {
  id: string;
  name: LocalizedText;
  description?: LocalizedText;
  items: string[];
}

export interface FieldSkill {
  id: string;
  title: LocalizedText;
  details: LocalizedText;
}

export interface SkillsData {
  categories: SkillCategory[];
  fieldSkills?: FieldSkill[];
}

export interface ProjectItem {
  id: string;
  featured: boolean;
  year: string;
  status: 'active' | 'maintained' | 'archived';
  category: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  impact: LocalizedText;
  technologies: string[];
  links: {
    repo?: string;
    demo?: string;
  };
}

export interface ProjectsData {
  items: ProjectItem[];
}

export interface UiData {
  nav: {
    home: LocalizedText;
    cv: LocalizedText;
    projects: LocalizedText;
    contact: LocalizedText;
    menuLabel: LocalizedText;
    themeToggle: LocalizedText;
    languageToggle: LocalizedText;
  };
  home: {
    viewCv: LocalizedText;
    viewProjects: LocalizedText;
    getInTouch: LocalizedText;
    featuredProjectsTitle: LocalizedText;
    featuredProjectsSubtitle: LocalizedText;
    allProjectsLink: LocalizedText;
    coreSkillsTitle: LocalizedText;
    coreSkillsSubtitle: LocalizedText;
    fullCvLink: LocalizedText;
  };
  cv: {
    title: LocalizedText;
    subtitle: LocalizedText;
    printPdf: LocalizedText;
    downloadMd: LocalizedText;
    experienceTitle: LocalizedText;
    skillsTitle: LocalizedText;
    educationTitle: LocalizedText;
    certificationsTitle: LocalizedText;
    languagesTitle: LocalizedText;
    present: LocalizedText;
    fieldSkillsTitle: LocalizedText;
    fieldSkillsSubtitle: LocalizedText;
  };
  projects: {
    title: LocalizedText;
    subtitle: LocalizedText;
    featuredBadge: LocalizedText;
    impactLabel: LocalizedText;
    sourceCode: LocalizedText;
    liveDemo: LocalizedText;
    statusLabels: {
      active: LocalizedText;
      maintained: LocalizedText;
      archived: LocalizedText;
    };
  };
  contact: {
    title: LocalizedText;
    subtitle: LocalizedText;
    directTitle: LocalizedText;
    emailLabel: LocalizedText;
    copyEmail: LocalizedText;
    copied: LocalizedText;
    locationLabel: LocalizedText;
    availabilityLabel: LocalizedText;
    profilesLabel: LocalizedText;
  };
  agents: {
    badge: LocalizedText;
    title: LocalizedText;
    description: LocalizedText;
    llmsDescription: LocalizedText;
    cvEnDescription: LocalizedText;
    cvEsDescription: LocalizedText;
    openFile: LocalizedText;
  };
  footer: {
    rights: LocalizedText;
    machineReadable: LocalizedText;
    seasonLabel: LocalizedText;
    seasons: {
      auto: LocalizedText;
      winter: LocalizedText;
      spring: LocalizedText;
      summer: LocalizedText;
      autumn: LocalizedText;
    };
  };
  meta: {
    homeDescription: LocalizedText;
    cvDescription: LocalizedText;
    projectsDescription: LocalizedText;
    contactDescription: LocalizedText;
  };
}
