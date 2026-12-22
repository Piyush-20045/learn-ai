import {
  LayoutDashboard,
  Map,
  Layers,
  FolderKanban,
  NotebookPen,
  Settings,
} from "lucide-react";

export const sections = [
  {
    href: "/roadmap",
    title: "Roadmap",
    icon: Map,
    description: "Explore the four-month curriculum",
    tone: "mint",
  },
  {
    href: "/review",
    title: "Review",
    icon: Layers,
    description: "Revisit concepts with active recall",
    tone: "amber",
  },
  {
    href: "/projects",
    title: "Projects",
    icon: FolderKanban,
    description: "Build six hands-on AI projects",
    tone: "blue",
  },
  {
    href: "/notes",
    title: "Notes",
    icon: NotebookPen,
    description: "Keep your notes and bookmarks",
    tone: "rose",
  },
] as const;

export const navigation = [
  { href: "/", title: "Dashboard", icon: LayoutDashboard },
  ...sections,
  { href: "/settings", title: "Settings", icon: Settings },
] as const;
