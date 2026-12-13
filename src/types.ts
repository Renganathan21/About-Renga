export interface SiteInfo {
  title: string;
  subtitle: string;
  logoText: string;
  resumeUrl: string;
  availabilityStatus: "available" | "busy" | "limited";
  availabilityText: string;
  currentRole: string;
  location: string;
  timezone: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
}

export interface HeroCTA {
  label: string;
  href: string;
  type: "primary" | "secondary" | "accent";
  icon: string;
}

export interface HeroInfo {
  badgeText: string;
  headline: string;
  subheadline: string;
  typingWords: string[];
  profileImage: string;
  ctas: HeroCTA[];
}

export interface SEOInfo {
  title: string;
  description: string;
  keywords: string[];
}

export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  cardBackgroundColor: string;
  textColor: string;
  textSecondaryColor?: string;
  gradientStart: string;
  gradientEnd: string;
  noiseOpacity: number;
  fonts?: {
    heading: string;
    body: string;
    mono: string;
  };
  borderRadius?: string;
}

export interface AboutHighlight {
  title: string;
  description: string;
  icon: string;
}

export interface AboutInfo {
  title: string;
  subtitle: string;
  introduction: string;
  description: string[];
  profileImage: string;
  highlights: AboutHighlight[];
}

export interface SkillsCategory {
  title: string;
  icon: string;
  skills: string[];
}

export interface SkillsInfo {
  title: string;
  subtitle: string;
  categories: SkillsCategory[];
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  description: string;
  features: string[];
}

export interface ServicesInfo {
  title: string;
  subtitle: string;
  closingNote?: string;
  items: ServiceItem[];
}

export interface WorkProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface WorkProcess {
  title: string;
  steps: WorkProcessStep[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  employmentType: string;
  location: string;
  workMode: string;
  duration: string;
  experience: string;
  current?: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  projects: string[];
}

export interface ExperienceInfo {
  title: string;
  subtitle: string;
  items: ExperienceItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  slug?: string;
  category: string;
  featured?: boolean;
  status: string;
  year?: string;
  description: string;
  challenge?: string;
  solution?: string;
  proof?: string[];
  responsibilities?: string[];
  technologies: string[];
  features: string[];
  teamSize?: string;
  role?: string;
  github?: string;
  demo?: string;
  color?: string;
}

export interface SecondaryProjectItem {
  id: string;
  title: string;
  status: string;
  summary: string;
  architecture?: {
    ui: string;
    api: string;
    persistence: string;
  };
  technologies: string[];
  demo?: string;
  github?: string;
}

export interface ProjectsInfo {
  title: string;
  subtitle: string;
  categories: string[];
  featured: ProjectItem[];
  moreWorkTitle?: string;
  secondary?: SecondaryProjectItem[];
}

export interface BookPurchaseLinks {
  amazon?: string;
  kindle?: string;
  paperback?: string;
}

export interface BookItem {
  id: string;
  featured?: boolean;
  title: string;
  status: string;
  type: string;
  genre: string[];
  description: string;
  shortDescription?: string;
  published?: boolean;
  publishYear?: string;
  pages?: number | null;
  language?: string;
  purchaseLinks?: BookPurchaseLinks;
  progress?: number;
}

export interface BooksInfo {
  title: string;
  subtitle: string;
  items: BookItem[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

export interface FAQInfo {
  title: string;
  subtitle: string;
  items: FAQItem[];
}

export interface TimelineItem {
  year: string;
  title: string;
  category: string;
  description: string;
  icon: string;
}

export interface TimelineInfo {
  title: string;
  subtitle: string;
  items: TimelineItem[];
}

export interface ContactInfo {
  title: string;
  subtitle: string;
  email: string;
  location: string;
  timezone?: string;
  ctaText?: string;
}

export interface SocialLink {
  platform: string;
  username: string;
  url: string;
  icon?: string;
}

export interface FooterInfo {
  brand: string;
  tagline: string;
  description: string;
  copyright: { text: string; showCurrentYear: boolean };
  quickLinks: { title: string; href: string }[];
  quote: string;
}

export interface PortfolioData {
  site: SiteInfo;
  navigation: NavItem[];
  hero: HeroInfo;
  seo: SEOInfo;
  theme: ThemeConfig;
  about: AboutInfo;
  skills: SkillsInfo;
  services: ServicesInfo;
  workProcess: WorkProcess;
  experience: ExperienceInfo;
  projects: ProjectsInfo;
  books: BooksInfo;
  timeline: TimelineInfo;
  contact: ContactInfo;
  socials: SocialLink[];
  footer: FooterInfo;
  faq?: FAQInfo;
}
