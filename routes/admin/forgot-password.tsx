import { t } from "../../utils/i18n.ts";
import { Icon, Icons } from "../../components/layout/Icons.tsx";

export default function ForgotPassword() {
  return (
    <div class="flex min-h-screen items-center justify-center bg-[#F8F9FB] p-4">
      <div class="w-full max-w-sm">
        <div class="mb-8 text-center">
          <span class="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-green text-white">
            <Icon path={Icons.inventory} size={28} />
          </span>
          <h1 class="font-display text-xl font-semibold text-ink">
            {t("app.name")}
          </h1>
          <p class="mt-1 text-xs text-muted-foreground">
            {t("auth.forgotPassword")}
          </p>
        </div>

        <div class="rounded-2xl border border-ink/5 bg-background p-6 shadow-sm">
          <div class="space-y-4">
            <p class="text-sm text-muted-foreground">
              আপনার নিবন্ধিত ইমেইল ঠিকানা দিন। আমরা পাসওয়ার্ড রিসেট লিংক পাঠাব।
            </p>
            <div>
              <label class="text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">
                {t("auth.email")}
              </label>
              <input
                type="email"
                placeholder="admin@stockflow.com"
                class="mt-1.5 h-10 w-full rounded-xl border border-ink/10 bg-background px-3 text-sm outline-none focus:border-green focus:ring-4 focus:ring-green/10"
              />
            </div>
            <button
              type="submit"
              class="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-green px-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-green/90"
            >
              রিসেট লিংক পাঠান
            </button>
            <div class="text-center">
              <a
                href="/admin"
                class="text-xs text-muted-foreground underline transition hover:text-ink"
              >
                {t("common.back")} → {t("auth.login")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
