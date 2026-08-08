import type { LucideIcon } from "lucide-react";
import type { Route } from "next";
import {
  Award,
  BarChart3,
  BookOpenCheck,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesCombined,
  CreditCard,
  FileBadge2,
  FileText,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  LockKeyhole,
  Presentation,
  ScrollText,
  Settings,
  Share2,
  UserRound,
  Zap,
} from "lucide-react";

export type NavigationItem = {
  href: Route;
  label: string;
  description: string;
  icon: LucideIcon;
};

export type NavigationGroup = {
  label: string;
  items: NavigationItem[];
};

export const navigationGroups: NavigationGroup[] = [
  {
    label: "Workspace",
    items: [
      {
        href: "/dashboard",
        label: "Dashboard",
        description: "Overview",
        icon: LayoutDashboard,
      },
      {
        href: "/profile",
        label: "Profile",
        description: "Personal details",
        icon: UserRound,
      },
      {
        href: "/vault",
        label: "Vault",
        description: "Encrypted storage",
        icon: LockKeyhole,
      },
      {
        href: "/share",
        label: "Share Center",
        description: "Shared links",
        icon: Share2,
      },
    ],
  },
  {
    label: "Identity",
    items: [
      {
        href: "/passport",
        label: "Passport Card",
        description: "Digital Passport Studio",
        icon: CreditCard,
      },
      {
        href: "/academic",
        label: "Academic",
        description: "Education & degrees",
        icon: GraduationCap,
      },
      {
        href: "/transcript",
        label: "Transcript",
        description: "Academic records",
        icon: ScrollText,
      },
      {
        href: "/certificates",
        label: "Certificates",
        description: "Licenses & certifications",
        icon: FileBadge2,
      },
      {
        href: "/organizations",
        label: "Organizations",
        description: "Institutions & directory",
        icon: Building2,
      },
      {
        href: "/research",
        label: "Research",
        description: "Publications & papers",
        icon: BookOpenCheck,
      },
      {
        href: "/projects",
        label: "Projects",
        description: "Portfolio & projects",
        icon: FolderKanban,
      },
      {
        href: "/professional",
        label: "Professional",
        description: "Work experience",
        icon: BriefcaseBusiness,
      },
      { href: "/skills", label: "Skills", description: "Skills & expertise", icon: Zap },
      {
        href: "/achievements",
        label: "Achievements",
        description: "Awards & honors",
        icon: Award,
      },
    ],
  },
  {
    label: "Present",
    items: [
      {
        href: "/career",
        label: "Career",
        description: "Career roadmap",
        icon: ChartNoAxesCombined,
      },
      {
        href: "/resume",
        label: "Resume",
        description: "CV & resume builder",
        icon: FileText,
      },
      {
        href: "/portfolio",
        label: "Portfolio",
        description: "Public showcase",
        icon: Presentation,
      },
      {
        href: "/analytics",
        label: "Analytics",
        description: "Activity & metrics",
        icon: BarChart3,
      },
      {
        href: "/settings",
        label: "Settings",
        description: "Account settings",
        icon: Settings,
      },
    ],
  },
];
