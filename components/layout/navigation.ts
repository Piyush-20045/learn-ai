import { LayoutDashboard, ListOrdered, Map, Layers, FolderKanban, Settings } from "lucide-react";
export const navigation = [
  { href: "/", title: "Dashboard", icon: LayoutDashboard },
  { href: "/topics", title: "Topics", icon: ListOrdered },
  { href: "/roadmap", title: "Roadmap", icon: Map },
  { href: "/review", title: "Revision", icon: Layers },
  { href: "/projects", title: "Projects", icon: FolderKanban },
  { href: "/settings", title: "Settings", icon: Settings },
] as const;
