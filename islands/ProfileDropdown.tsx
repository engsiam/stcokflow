import { useEffect, useRef, useState } from "preact/hooks";
import { t } from "../utils/i18n.ts";
import { Icon, Icons } from "../components/layout/Icons.tsx";
import { LanguageToggle } from "./LanguageToggle.tsx";

export function ProfileDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem("stockflow-auth");
    }
    globalThis.location.href = "/admin";
  };

  return (
    <div ref={ref} class="relative">
      <div class="flex items-center gap-2">
        <LanguageToggle />
        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          class="flex items-center gap-2 rounded-xl border border-ink/10 px-3 py-1.5 transition-colors hover:bg-sand/60"
        >
          <span class="grid h-8 w-8 place-items-center rounded-lg bg-green text-xs font-bold text-white">
            {t("app.name").charAt(0)}
          </span>
          <div class="hidden sm:block">
            <p class="text-sm font-medium text-ink leading-tight">
              {t("app.name")}
            </p>
            <p class="text-[11px] text-muted-foreground">admin@stockflow.com</p>
          </div>
          <Icon path={Icons.chevronDown} size={14} />
        </button>
      </div>

      {open && (
        <div class="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-ink/10 bg-background shadow-lg">
          <div class="border-b border-ink/5 px-4 py-3">
            <p class="text-sm font-medium text-ink">{t("app.name")}</p>
            <p class="text-[11px] text-muted-foreground">admin@stockflow.com</p>
          </div>
          <div class="p-1.5">
            <a
              href="/dashboard/settings"
              onClick={() => setOpen(false)}
              class="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-ink transition-colors hover:bg-sand/60"
            >
              <Icon path={Icons.settings} size={16} />
              {t("nav.settings")}
            </a>
            <button
              type="button"
              onClick={handleLogout}
              class="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-rose-600 transition-colors hover:bg-rose-50"
            >
              <Icon path={Icons.logout} size={16} />
              {t("auth.logout")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
