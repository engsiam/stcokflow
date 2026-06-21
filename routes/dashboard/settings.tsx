import { getLanguage, t, tLang } from "../../utils/i18n.ts";
import { Icon, Icons } from "../../components/layout/Icons.tsx";
import SettingsLanguage from "../../islands/SettingsLanguage.tsx";

const inputClass =
  "mt-1.5 h-10 w-full rounded-xl border border-ink/10 bg-background px-3 text-sm outline-none focus:border-green focus:ring-4 focus:ring-green/10";
const labelClass =
  "text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground";
const cardClass = "rounded-2xl border border-ink/5 bg-background p-6 shadow-sm";
const saveBtnClass =
  "inline-flex h-9 items-center gap-1.5 rounded-full bg-green px-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-green/90";

export default function SettingsPage() {
  const lang = getLanguage();

  return (
    <>
      <div class="mb-6">
        <h1 class="font-display text-lg font-semibold text-ink lg:text-xl">
          {t("settings.title")}
        </h1>
        <p class="text-xs text-muted-foreground">{t("common.overview")}</p>
      </div>

      <div class="grid gap-6 lg:grid-cols-2">
        <div class={cardClass}>
          <div class="flex items-center gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-xl bg-green/10 text-green">
              <Icon path={Icons.purchase} size={20} />
            </span>
            <div>
              <h2 class="font-display text-base font-semibold text-ink">
                {t("settings.company")}
              </h2>
              <p class="text-xs text-muted-foreground">
                {t("common.overview")}
              </p>
            </div>
          </div>
          <div class="mt-5 space-y-4">
            <div>
              <label class={labelClass}>{tLang("app.name", lang)}</label>
              <input value={t("app.name")} class={inputClass} />
            </div>
            <div>
              <label class={labelClass}>{t("settings.currency")}</label>
              <input value="BDT (৳)" class={inputClass} readOnly />
            </div>
            <div>
              <label class={labelClass}>{t("settings.language")}</label>
              <SettingsLanguage lang={lang} />
            </div>
            <button type="button" class={saveBtnClass}>
              <Icon path={Icons.purchase} size={14} /> {t("common.saveChanges")}
            </button>
          </div>
        </div>

        <div class={cardClass}>
          <div class="flex items-center gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-xl bg-gold/10 text-gold">
              <Icon path={Icons.settings} size={20} />
            </span>
            <div>
              <h2 class="font-display text-base font-semibold text-ink">
                {t("settings.invoice")}
              </h2>
              <p class="text-xs text-muted-foreground">{t("settings.title")}</p>
            </div>
          </div>
          <div class="mt-5 space-y-4">
            <div>
              <label class={labelClass}>{t("sales.invoice")} Prefix</label>
              <input value="INV-" class={inputClass} />
            </div>
            <div>
              <label class={labelClass}>Invoice Footer</label>
              <input
                value="{t('app.name')} — {t('app.tagline')}"
                class={inputClass}
              />
            </div>
            <button type="button" class={saveBtnClass}>
              <Icon path={Icons.purchase} size={14} /> {t("common.saveChanges")}
            </button>
          </div>
        </div>

        <div class={cardClass}>
          <div class="flex items-center gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-500">
              <Icon path={Icons.users} size={20} />
            </span>
            <div>
              <h2 class="font-display text-base font-semibold text-ink">
                {t("settings.users")}
              </h2>
              <p class="text-xs text-muted-foreground">
                {t("common.overview")}
              </p>
            </div>
          </div>
          <div class="mt-5 space-y-4">
            <div>
              <label class={labelClass}>{t("auth.email")}</label>
              <input value="admin@stockflow.com" class={inputClass} />
            </div>
            <div>
              <label class={labelClass}>{t("auth.password")}</label>
              <input type="password" value="********" class={inputClass} />
            </div>
            <button type="button" class={saveBtnClass}>
              <Icon path={Icons.purchase} size={14} /> {t("common.saveChanges")}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
