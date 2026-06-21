import { getLanguage, setLanguage } from "../../utils/i18n.ts";

export function LanguageToggle() {
  const lang = getLanguage();
  const toggle = () => {
    setLanguage(lang === "bn" ? "en" : "bn");
    globalThis.location.reload();
  };

  return (
    <button
      type="button"
      onClick={toggle}
      class="inline-flex h-8 items-center gap-1 rounded-lg border border-ink/10 px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-sand/60 hover:text-ink"
    >
      {lang === "bn" ? "EN" : "বাং"}
    </button>
  );
}
