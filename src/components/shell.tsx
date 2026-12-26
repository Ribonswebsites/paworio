import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, Compass, Heart, MapPin, PawPrint } from "lucide-react";
import type { ReactNode } from "react";
import { counts } from "@/data/directory";
import { useVault } from "@/lib/vault";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/explore", label: "Directory", icon: Compass },
  { to: "/cities", label: "Cities", icon: MapPin },
  { to: "/guides", label: "Guides", icon: BookOpen },
  { to: "/saved", label: "Saved", icon: Heart },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const saved = useVault().saved.length;
  const tally = counts();

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-fg">
              <PawPrint className="size-4" strokeWidth={2.25} />
            </span>
            <span className="leading-none">
              <span className="block font-display text-lg tracking-tight">Paworio</span>
              <span className="hidden text-xs text-muted sm:block">Doctors and trainers, worldwide</span>
            </span>
          </Link>
          <nav className="ml-auto hidden items-center gap-1 md:flex">
            {nav.map((item) => {
              const active = path === item.to || path.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm",
                    active ? "bg-primary text-primary-fg" : "text-fg hover:bg-surface-2",
                  )}
                >
                  {item.label}
                  {item.to === "/saved" && saved > 0 ? (
                    <span className={cn("text-xs", active ? "text-primary-fg" : "text-muted")}>{saved}</span>
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-8 sm:px-6 md:pb-16 md:pt-10">{children}</main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:px-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-xl leading-relaxed">
            Paworio is a public directory, not a clinic. {tally.all} records across {tally.countries} countries,
            transcribed from pages those hospitals and trainers publish. Facts change. Call before you travel.
            Nothing here is a diagnosis.
          </p>
          <p>Install it from your browser to keep it on your home screen.</p>
        </div>
      </footer>
      <nav className="fixed inset-x-0 bottom-0 z-30 grid h-16 grid-cols-4 border-t border-line bg-surface md:hidden">
        {nav.map((item) => {
          const active = path === item.to || path.startsWith(`${item.to}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex flex-col items-center justify-center gap-1 text-xs",
                active ? "text-primary" : "text-muted",
              )}
            >
              <Icon className="size-5" strokeWidth={active ? 2.4 : 1.8} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}