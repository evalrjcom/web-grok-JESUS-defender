import { Link, useRouterState } from "@tanstack/react-router";
import { Footprints, House, MessageCircle, Scale, Shield } from "lucide-react";
import type { ReactNode } from "react";
import { Mark } from "./mark";
import { useStorageProblem } from "@/lib/progress";

const nav = [
  { to: "/", label: "Home", icon: House },
  { to: "/armor", label: "Armor", icon: Shield },
  { to: "/questions", label: "Ask", icon: MessageCircle },
  { to: "/fallacies", label: "Logic", icon: Scale },
  { to: "/practice", label: "Walk", icon: Footprints },
] as const;

function isActive(to: string, path: string) {
  if (to === "/") return path === "/";
  return path === to || path.startsWith(`${to}/`);
}

export function Shell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const storageProblem = useStorageProblem();

  return (
    <div className="min-h-screen bg-bg text-fg">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-surface focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <header className="topbar sticky top-0 z-20 border-b border-line bg-bg/95 backdrop-blur">
        <div className="mx-auto flex min-h-14 max-w-2xl items-center justify-between px-5">
          <Link to="/" className="flex min-h-11 items-center gap-2">
            <Mark className="size-7 text-accent" />
            <span className="font-serif text-xl leading-none">Ready Defense</span>
          </Link>
          <Link to="/values" className="min-h-11 px-1 text-sm text-muted">
            God’s values
          </Link>
        </div>
      </header>
      {storageProblem ? (
        <p className="border-b border-line bg-surface px-5 py-2 text-center text-sm text-muted" role="status">
          This device could not store that. It stays on the screen until you leave.
        </p>
      ) : null}
      <main id="content" className="sheet mx-auto w-full max-w-2xl px-5 pt-6">
        <div key={path} className="arrive">
          {children}
        </div>
      </main>
      <nav className="dock fixed inset-x-0 bottom-0 z-20 border-t border-line bg-bg" aria-label="Primary">
        <ul className="mx-auto grid max-w-2xl grid-cols-5">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to, path);
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={
                    "relative mx-1 flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl text-xs tone " +
                    (active ? "bg-surface text-accent" : "text-muted")
                  }
                  aria-current={active ? "page" : undefined}
                >
                  <Icon className="size-5" strokeWidth={1.75} />
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={
                      "absolute top-0 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-accent tone " +
                      (active ? "scale-x-100" : "scale-x-0")
                    }
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
