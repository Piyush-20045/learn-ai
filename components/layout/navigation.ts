import { LayoutDashboard, Map, Layers, Settings } from "lucide-react";
export const navigation = [
  { href: "/", title: "Dashboard", icon: LayoutDashboard },
  { href: "/roadmap", title: "Roadmap", icon: Map },
  { href: "/review", title: "Revision", icon: Layers },
  { href: "/settings", title: "Settings", icon: Settings },
] as const;
