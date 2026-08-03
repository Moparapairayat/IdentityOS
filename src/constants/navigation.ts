import type { LucideIcon } from "lucide-react";
import type { Route } from "next";
import {
  Award,
  BarChart3,
  BookOpenCheck,
  BriefcaseBusiness,
  ChartNoAxesCombined,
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
  Sparkles,
  UserRound,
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
        description: "Identity overview",
        icon: LayoutDashboard,
      },
      {
        href: "/profile",
        label: "Profile",
        description: "Personal identity",
        icon: UserRound,
      },
      {
        href: "/vault",
        label: "Vault",
        description: "Secure evidence",
        icon: LockKeyhole,
      },
      {
        href: "/share",
        label: "Share Center",
        description: "Permission links",
        icon: Share2,
      },
    ],
  },
  {
    label: "Identity",
    items: [
      {
        href: "/academic",
        label: "Academic",
        description: "Degrees and education",
        icon: GraduationCap,
      },
      {
        href: "/transcript",
        label: "Transcript",
        description: "Official transcripts",
        icon: ScrollText,
      },
      {
        href: "/certificates",
        label: "Certificates",
        description: "Credential evidence",
        icon: FileBadge2,
      },
      {
        href: "/research",
        label: "Research",
        description: "Research outputs",
        icon: BookOpenCheck,
      },
      {
        href: "/projects",
        label: "Projects",
        description: "Proof of work",
        icon: FolderKanban,
      },
      {
        href: "/professional",
        label: "Professional",
        description: "Professional profiles",
        icon: BriefcaseBusiness,
      },
      { href: "/skills", label: "Skills", description: "Capabilities", icon: Sparkles },
      {
        href: "/achievements",
        label: "Achievements",
        description: "Recognition",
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
        description: "Career direction",
        icon: ChartNoAxesCombined,
      },
      {
        href: "/resume",
        label: "Resume",
        description: "Tailored resumes",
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
        description: "Share insights",
        icon: BarChart3,
      },
      {
        href: "/settings",
        label: "Settings",
        description: "Identity controls",
        icon: Settings,
      },
    ],
  },
];
