import { t } from "../utils/i18n.ts";
import { Icon, Icons } from "../components/layout/Icons.tsx";
import { useState } from "preact/hooks";

interface NavItem {
  icon: string;
  labelKey: string;
  to: string;
}

const navItems: NavItem[] = [
  { icon: "dashboard", labelKey: "nav.dashboard", to: "/dashboard" },
  { icon: "products", labelKey: "nav.products", to: "/dashboard/products" },
  { icon: "inventory", labelKey: "nav.inventory", to: "/dashboard/inventory" },
  { icon: "purchase", labelKey: "nav.purchase", to: "/dashboard/purchase" },
  { icon: "sales", labelKey: "nav.sales", to: "/dashboard/sales" },
  { icon: "customers", labelKey: "nav.customers", to: "/dashboard/customers" },
  { icon: "suppliers", labelKey: "nav.suppliers", to: "/dashboard/suppliers" },
  { icon: "expenses", labelKey: "nav.expenses", to: "/dashboard/expenses" },
  { icon: "reports", labelKey: "nav.reports", to: "/dashboard/reports" },
  { icon: "settings", labelKey: "nav.settings", to: "/dashboard/settings" },
];

export function Sidebar({ currentPath }: { currentPath: string }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem("stockflow-auth");
    }
    globalThis.location.href = "/admin";
  };

  const sidebarContent = (
    <>
      <div class="flex h-16 items-center justify-between border-b border-ink/10 px-4">
        <a href="/dashboard" class="flex items-center gap-2.5">
          <span class="grid h-9 w-9 place-items-center rounded-xl bg-green text-white">
            <Icon path={Icons.inventory} size={18} />
          </span>
          {!collapsed && (
            <span class="font-display text-lg font-semibold tracking-tight text-ink">
              {t("app.name")}
            </span>
          )}
        </a>
        <div class="flex items-center gap-1">
          {!collapsed && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              class="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-sand/60 hover:text-ink transition-colors lg:hidden"
            >
              <Icon path={Icons.x} size={16} />
            </button>
          )}
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            class="hidden h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-sand/60 hover:text-ink transition-colors lg:flex"
          >
            <Icon path={Icons.chevronLeft} size={16} />
          </button>
        </div>
      </div>

      <nav class="flex-1 overflow-y-auto px-3 py-4">
        <ul class="space-y-0.5">
          {navItems.map(({ icon, labelKey, to }) => {
            const isActive = currentPath === to ||
              (to !== "/dashboard" && currentPath.startsWith(to));
            return (
              <li key={to}>
                <a
                  href={to}
                  class={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-green/10 text-green"
                      : "text-muted-foreground hover:bg-sand/60 hover:text-ink"
                  } ${collapsed ? "justify-center" : ""}`}
                >
                  <Icon path={Icons[icon as keyof typeof Icons]} size={20} />
                  {!collapsed && <span>{t(labelKey)}</span>}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div class="border-t border-ink/10 px-3 py-4">
        <button
          type="button"
          onClick={handleLogout}
          class={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-red-50 hover:text-red-600 ${
            collapsed ? "justify-center" : ""
          }`}
        >
          <Icon path={Icons.logout} size={20} />
          {!collapsed && <span>{t("auth.logout")}</span>}
        </button>
      </div>
    </>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        class="fixed left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl border border-ink/10 bg-background shadow-soft lg:hidden"
      >
        <Icon path={Icons.menu} size={20} />
      </button>

      {mobileOpen && (
        <div
          class="fixed inset-0 z-40 cursor-pointer bg-black/30 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        class={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-ink/10 bg-background transition-all duration-300 ease-out lg:static lg:z-auto ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } ${collapsed ? "w-[72px]" : "w-[260px]"}`}
      >
        {sidebarContent}
      </aside>

      <nav class="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-ink/10 bg-background px-2 py-1 shadow-soft lg:hidden">
        {["dashboard", "products", "inventory", "sales"].map((key) => {
          const item = navItems.find((n) => n.icon === key)!;
          const isActive = currentPath === item.to ||
            (item.to !== "/dashboard" && currentPath.startsWith(item.to));
          return (
            <a
              key={item.to}
              href={item.to}
              class={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-[10px] font-medium transition ${
                isActive ? "text-green" : "text-muted-foreground hover:text-ink"
              }`}
            >
              <Icon
                path={Icons[item.icon as keyof typeof Icons]}
                size={18}
              />
              {t(item.labelKey)}
            </a>
          );
        })}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          class="flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-[10px] font-medium text-muted-foreground transition hover:text-ink"
        >
          <Icon path={Icons.menu} size={18} />
          {t("common.more")}
        </button>
      </nav>
    </>
  );
}
