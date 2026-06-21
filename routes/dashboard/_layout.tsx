import { define } from "../../utils.ts";
import { Sidebar } from "../../islands/Sidebar.tsx";
import { ProfileDropdown } from "../../islands/ProfileDropdown.tsx";
import { setServerLang } from "../../utils/i18n.ts";

export default define.layout(({ Component, url, state }) => {
  setServerLang(state.lang);
  return (
    <div class="flex min-h-screen bg-[#F8F9FB]">
      <Sidebar currentPath={url.pathname} />
      <div class="flex-1 min-h-screen overflow-x-hidden overflow-y-auto">
        <header class="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-ink/10 bg-background/80 px-6 backdrop-blur-xl lg:px-8">
          <div>
            <h1 class="font-display text-lg font-semibold text-ink lg:text-xl" />
          </div>
          <div class="flex items-center gap-3">
            <ProfileDropdown />
          </div>
        </header>
        <main class="px-4 pb-24 pt-6 lg:px-8 lg:pb-12">
          <Component />
        </main>
      </div>
    </div>
  );
});
