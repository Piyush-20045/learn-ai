"use client";

import { StorageWarning } from "@/components/learning/store";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, useSyncExternalStore } from "react";
import { CalendarDays, Layers3, Menu, PanelLeft, X } from "lucide-react";
import { ThemePicker } from "./theme-picker";
import { navigation } from "./navigation";

function subscribe(update: () => void) {
  const timer = setInterval(update, 60000);
  return () => clearInterval(timer);
}

function Today() {
  const date = useSyncExternalStore(
    subscribe,
    () =>
      new Date().toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    () => "",
  );
  return (
    <span className="ml-auto hidden items-center gap-2 text-sm text-muted-foreground sm:flex">
      <CalendarDays size={16} />
      {date}
    </span>
  );
}

function Sidebar({ close }: { close?: () => void }) {
  const path = usePathname();
  return (
    <div className="flex min-h-full flex-col bg-card px-5 py-7">
      <div className="mb-11 flex items-center justify-between px-2">
        <Link
          href="/"
          onClick={close}
          className="flex items-center gap-3 text-2xl font-bold tracking-tight"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
            <Layers3 size={24} />
          </span>
          <span>
            AI<span className="text-primary">/</span>120
          </span>
        </Link>
        {close && (
          <button aria-label="Close menu" onClick={close}>
            <X />
          </button>
        )}
      </div>
      <div className="label mb-3 px-3">Workspace</div>
      <nav aria-label="Main" className="flex flex-1 flex-col gap-1.5">
        {navigation.map(({ href, title, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            onClick={close}
            aria-current={
              path === href ||
              (href === "/roadmap" && path.startsWith("/learn/"))
                ? "page"
                : undefined
            }
            className="flex items-center gap-3 rounded-lg px-3 py-3 text-[15px] font-medium text-muted-foreground last:mt-auto hover:bg-background aria-[current]:bg-accent aria-[current]:font-semibold aria-[current]:text-primary"
          >
            <Icon size={19} />
            {title}
          </Link>
        ))}
      </nav>
      <div className="mt-4 border-t pt-5">
        <ThemePicker />
      </div>
    </div>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(true);
  const path = usePathname();
  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:z-20 focus:bg-card focus:p-3"
        href="#main"
      >
        Skip to content
      </a>
      {expanded && (
        <aside className="fixed inset-y-0 hidden w-60 overflow-y-auto border-r md:block">
          <Sidebar />
        </aside>
      )}
      <dialog
        ref={dialog}
        aria-label="Navigation"
        className="m-0 h-dvh max-h-dvh w-72 bg-card text-foreground backdrop:bg-black/35"
      >
        <Sidebar close={() => dialog.current?.close()} />
      </dialog>
      <div className={expanded ? "md:ml-60" : ""}>
        <header className="flex h-16 items-center gap-4 border-b bg-card px-5 md:px-8">
          <button
            className="hidden md:block"
            aria-label="Toggle sidebar"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            <PanelLeft size={19} />
          </button>
          <button
            className="md:hidden"
            aria-label="Open menu"
            onClick={() => dialog.current?.showModal()}
          >
            <Menu size={22} />
          </button>
          <span className="border-l pl-4 text-sm font-medium">
            {navigation.find((item) => item.href === path)?.title ?? "Lesson"}
          </span>
          <Today />
        </header>
        <main
          id="main"
          className="mx-auto max-w-[1080px] px-5 py-8 md:px-10 md:py-12 lg:px-14"
        >
          <StorageWarning />
          {children}
        </main>
      </div>
    </>
  );
}
