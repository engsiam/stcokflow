import { setLanguage } from "../utils/i18n.ts";

export default function SettingsLanguage({ lang }: { lang: string }) {
  return (
    <div class="mt-1.5 flex items-center gap-3">
      <button
        type="button"
        onClick={() => {
          setLanguage("bn");
          globalThis.location.reload();
        }}
        class={`inline-flex h-10 items-center rounded-xl border px-4 text-sm font-medium transition-colors ${
          lang === "bn"
            ? "border-green bg-green/10 text-green"
            : "border-ink/10 text-muted-foreground hover:bg-sand/60"
        }`}
      >
        বাংলা
      </button>
      <button
        type="button"
        onClick={() => {
          setLanguage("en");
          globalThis.location.reload();
        }}
        class={`inline-flex h-10 items-center rounded-xl border px-4 text-sm font-medium transition-colors ${
          lang === "en"
            ? "border-green bg-green/10 text-green"
            : "border-ink/10 text-muted-foreground hover:bg-sand/60"
        }`}
      >
        English
      </button>
    </div>
  );
}
