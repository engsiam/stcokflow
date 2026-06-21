import { t } from "../../utils/i18n.ts";
import { formatBDT, formatNumber } from "../../utils/currency.ts";
import { Icon, Icons } from "../../components/layout/Icons.tsx";
import {
  lowStockProducts,
  outOfStockProducts,
  products,
} from "../../data/products.ts";
import { getSalesSummary, sales } from "../../data/sales.ts";
import { purchases } from "../../data/purchases.ts";
import { customers } from "../../data/customers.ts";
import type { JSX } from "preact";

function StatCard(
  { icon, label, value, sub }: {
    icon: string;
    label: string;
    value: string;
    sub?: { text: string; up: boolean };
  },
) {
  return (
    <div class="group relative overflow-hidden rounded-2xl border border-ink/5 bg-background p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
      <div class="flex items-start justify-between">
        <span class="grid h-11 w-11 place-items-center rounded-xl bg-green/10 text-green">
          <Icon path={icon} size={20} />
        </span>
        {sub && (
          <span
            class={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
              sub.up ? "bg-green/10 text-green" : "bg-rose-50 text-rose-600"
            }`}
          >
            <Icon
              path={sub.up ? Icons.arrowUpRight : Icons.arrowDownRight}
              size={12}
            />
            {sub.text}
          </span>
        )}
      </div>
      <p class="mt-4 text-xs font-medium text-muted-foreground">{label}</p>
      <p class="mt-1 font-display text-2xl font-semibold text-ink">{value}</p>
    </div>
  );
}

function tableHead(label: string, hidden?: string): JSX.Element {
  const cls = hidden
    ? `px-6 py-3.5 font-medium ${hidden}`
    : "px-6 py-3.5 font-medium";
  return <th class={cls}>{label}</th>;
}

export default function DashboardOverview() {
  const totalProducts = products.length;
  const totalStockValue = products.reduce(
    (s, p) => s + p.costPrice * p.stockQuantity,
    0,
  );
  const { totalRevenue, totalProfit } = getSalesSummary();
  const totalCustomers = customers.length;
  const lowStock = lowStockProducts;
  const outOfStock = outOfStockProducts;

  const recentSales = [...sales].sort((a, b) =>
    new Date(b.soldAt).getTime() - new Date(a.soldAt).getTime()
  ).slice(0, 5);
  const recentPurchases = [...purchases].sort((a, b) =>
    new Date(b.orderedAt).getTime() - new Date(a.orderedAt).getTime()
  ).slice(0, 5);

  const topSelling = [...products].sort((a, b) =>
    b.stockQuantity - a.stockQuantity
  ).slice(0, 5);

  return (
    <>
      <div class="mb-6 flex items-center justify-between">
        <div>
          <h1 class="font-display text-lg font-semibold text-ink lg:text-xl">
            {t("dashboard.title")}
          </h1>
          <p class="text-xs text-muted-foreground">{t("common.overview")}</p>
        </div>
      </div>

      <div class="mb-6">
        <h2 class="mb-3 font-display text-base font-semibold text-ink">
          {t("common.quickActions")}
        </h2>
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            {
              icon: Icons.products,
              label: t("common.addProductShort"),
              color: "text-green",
              bg: "bg-green/10",
              href: "/dashboard/products",
            },
            {
              icon: Icons.purchase,
              label: t("common.newPurchase"),
              color: "text-gold",
              bg: "bg-gold/10",
              href: "/dashboard/purchase",
            },
            {
              icon: Icons.suppliers,
              label: t("common.addSupplierShort"),
              color: "text-blue-500",
              bg: "bg-blue-50",
              href: "/dashboard/suppliers",
            },
            {
              icon: Icons.sales,
              label: t("common.recordSale"),
              color: "text-rose-500",
              bg: "bg-rose-50",
              href: "/dashboard/sales",
            },
            {
              icon: Icons.reports,
              label: t("common.reportsShort"),
              color: "text-green",
              bg: "bg-green/10",
              href: "/dashboard/reports",
            },
            {
              icon: Icons.customers,
              label: t("common.customersShort"),
              color: "text-rose-500",
              bg: "bg-rose-50",
              href: "/dashboard/customers",
            },
            {
              icon: Icons.inventory,
              label: t("common.inventoryShort"),
              color: "text-gold",
              bg: "bg-gold/10",
              href: "/dashboard/inventory",
            },
            {
              icon: Icons.settings,
              label: t("common.settingsShort"),
              color: "text-blue-500",
              bg: "bg-blue-50",
              href: "/dashboard/settings",
            },
          ].map(({ icon, label, color, bg, href }) => (
            <a
              key={label}
              href={href}
              class="flex cursor-pointer items-center gap-3 rounded-2xl border border-ink/5 bg-background p-4 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/10 hover:shadow-md"
            >
              <span
                class={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${bg} ${color}`}
              >
                <Icon path={icon} size={20} />
              </span>
              <span class="text-sm font-medium text-ink">{label}</span>
            </a>
          ))}
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          icon={Icons.products}
          label={t("dashboard.totalProducts")}
          value={formatNumber(totalProducts)}
        />
        <StatCard
          icon={Icons.inventory}
          label={t("dashboard.totalStockValue")}
          value={formatBDT(totalStockValue)}
        />
        <StatCard
          icon={Icons.sales}
          label={t("dashboard.monthlySales")}
          value={formatBDT(totalRevenue)}
          sub={{ text: "+18.3%", up: true }}
        />
        <StatCard
          icon={Icons.trendsUp}
          label={t("dashboard.monthlyProfit")}
          value={formatBDT(totalProfit)}
          sub={{ text: "+12.5%", up: true }}
        />
        <StatCard
          icon={Icons.users}
          label={t("dashboard.totalCustomers")}
          value={formatNumber(totalCustomers)}
          sub={{ text: "+8.2%", up: true }}
        />
      </div>

      {lowStock.length > 0 && (
        <div class="mt-8">
          <div class="mb-4 flex items-center gap-2.5">
            <span class="grid h-7 w-7 place-items-center rounded-lg bg-gold/10 text-gold">
              <Icon path={Icons.alertTriangle} size={16} />
            </span>
            <h2 class="font-display text-base font-semibold text-ink">
              {t("dashboard.lowStockAlert")}
            </h2>
            <span class="inline-flex items-center rounded-full bg-gold/10 px-2.5 py-0.5 text-[11px] font-semibold text-gold">
              {lowStock.length + outOfStock.length}
            </span>
          </div>
          <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[...lowStock, ...outOfStock].slice(0, 6).map((item) => {
              const isOut = item.stockQuantity === 0;
              const color = isOut ? "text-rose-600" : "text-gold";
              const bg = isOut ? "bg-rose-50" : "bg-gold/10";
              return (
                <div class="flex items-center justify-between gap-4 rounded-2xl border border-ink/5 bg-background p-4 shadow-sm transition-all duration-200 hover:shadow-md">
                  <div class="flex items-center gap-3 min-w-0 flex-1">
                    <span
                      class={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${bg} ${color}`}
                    >
                      <Icon path={Icons.package} size={16} />
                    </span>
                    <div class="min-w-0">
                      <p class="truncate text-sm font-medium text-ink">
                        {item.name}
                      </p>
                      <p class="text-xs text-muted-foreground">
                        <span class={`font-semibold ${color}`}>
                          {item.stockQuantity}
                        </span>
                        {isOut
                          ? t("common.outOfStockText")
                          : t("common.unitsRemaining")}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div class="mt-8 grid gap-4 sm:grid-cols-2">
        <div class="overflow-hidden rounded-2xl border border-ink/5 bg-background shadow-sm">
          <div class="flex items-center justify-between border-b border-ink/5 px-6 py-4">
            <div class="flex items-center gap-3">
              <Icon path={Icons.sales} size={20} />
              <h2 class="font-display text-base font-semibold text-ink">
                {t("dashboard.recentSales")}
              </h2>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead>
                <tr class="border-b border-ink/5 bg-[#F8F9FB] text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {tableHead(t("common.slNo"), "w-12 px-4")}
                  {tableHead(t("common.invoice"))}
                  {tableHead(t("common.customer"), "hidden sm:table-cell")}
                  {tableHead(t("common.amount"))}
                  {tableHead(t("common.date"), "hidden md:table-cell")}
                </tr>
              </thead>
              <tbody>
                {recentSales.map((sale, i, arr) => (
                  <tr
                    class={`border-b border-ink/5 transition-colors hover:bg-[#F8F9FB] ${
                      i === arr.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <td class="w-12 px-4 py-4 text-xs text-muted-foreground">
                      {i + 1}
                    </td>
                    <td class="px-6 py-4 font-medium text-ink">
                      {sale.invoiceNumber}
                    </td>
                    <td class="hidden px-6 py-4 text-muted-foreground sm:table-cell">
                      {sale.customerName}
                    </td>
                    <td class="px-6 py-4 font-medium text-ink">
                      {formatBDT(sale.totalAmount)}
                    </td>
                    <td class="hidden px-6 py-4 text-muted-foreground md:table-cell">
                      {sale.soldAt}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div class="overflow-hidden rounded-2xl border border-ink/5 bg-background shadow-sm">
          <div class="flex items-center justify-between border-b border-ink/5 px-6 py-4">
            <div class="flex items-center gap-3">
              <Icon path={Icons.purchase} size={20} />
              <h2 class="font-display text-base font-semibold text-ink">
                {t("dashboard.recentPurchases")}
              </h2>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead>
                <tr class="border-b border-ink/5 bg-[#F8F9FB] text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {tableHead(t("common.slNo"), "w-12 px-4")}
                  {tableHead(t("common.orderNumber"))}
                  {tableHead(t("common.status"), "hidden sm:table-cell")}
                  {tableHead(t("common.amount"))}
                  {tableHead(t("common.date"), "hidden md:table-cell")}
                </tr>
              </thead>
              <tbody>
                {recentPurchases.map((po, i, arr) => {
                  const statusColors: Record<string, string> = {
                    received: "bg-green/10 text-green border-green/15",
                    pending: "bg-gold/10 text-gold border-gold/20",
                    cancelled: "bg-rose-50 text-rose-600 border-rose-200",
                  };
                  return (
                    <tr
                      class={`border-b border-ink/5 transition-colors hover:bg-[#F8F9FB] ${
                        i === arr.length - 1 ? "border-b-0" : ""
                      }`}
                    >
                      <td class="w-12 px-4 py-4 text-xs text-muted-foreground">
                        {i + 1}
                      </td>
                      <td class="px-6 py-4 font-medium text-ink">
                        {po.orderNumber}
                      </td>
                      <td class="hidden px-6 py-4 sm:table-cell">
                        <span
                          class={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                            statusColors[po.status] || ""
                          }`}
                        >
                          {po.status}
                        </span>
                      </td>
                      <td class="px-6 py-4 font-medium text-ink">
                        {formatBDT(po.totalCost)}
                      </td>
                      <td class="hidden px-6 py-4 text-muted-foreground md:table-cell">
                        {po.orderedAt}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="mt-8 overflow-hidden rounded-2xl border border-ink/5 bg-background shadow-sm">
        <div class="border-b border-ink/5 px-6 py-4">
          <h2 class="font-display text-base font-semibold text-ink">
            {t("dashboard.topSelling")}
          </h2>
        </div>
        <div class="divide-y divide-ink/5">
          {topSelling.map((p, i) => (
            <div class="flex items-center justify-between px-6 py-4">
              <div class="flex items-center gap-4">
                <span class="grid h-7 w-7 place-items-center rounded-lg bg-[#F8F9FB] text-xs font-bold text-muted-foreground">
                  {i + 1}
                </span>
                <div>
                  <p class="text-sm font-medium text-ink">{p.name}</p>
                  <p class="text-xs text-muted-foreground">
                    {formatNumber(p.stockQuantity)} in stock
                  </p>
                </div>
              </div>
              <div class="text-right">
                <p class="text-sm font-semibold text-ink">
                  {formatBDT(p.sellingPrice)}
                </p>
                <p class="text-xs text-green font-medium">
                  {Math.round(
                    (p.sellingPrice - p.costPrice) / p.costPrice * 100,
                  )}% margin
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-xl bg-green/10 text-green">
              <Icon path={Icons.package} size={20} />
            </span>
            <div>
              <p class="text-xs text-muted-foreground">
                {t("inventory.lowStock")}
              </p>
              <p class="font-display text-xl font-semibold text-ink">
                {lowStock.length}
              </p>
            </div>
          </div>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-xl bg-gold/10 text-gold">
              <Icon path={Icons.trendsUp} size={20} />
            </span>
            <div>
              <p class="text-xs text-muted-foreground">
                {t("dashboard.monthlySales")}
              </p>
              <p class="font-display text-xl font-semibold text-ink">
                {formatBDT(totalRevenue)}
              </p>
            </div>
          </div>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-500">
              <Icon path={Icons.customers} size={20} />
            </span>
            <div>
              <p class="text-xs text-muted-foreground">
                {t("dashboard.totalCustomers")}
              </p>
              <p class="font-display text-xl font-semibold text-ink">
                {totalCustomers}
              </p>
            </div>
          </div>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-xl bg-rose-50 text-rose-500">
              <Icon path={Icons.alertTriangle} size={20} />
            </span>
            <div>
              <p class="text-xs text-muted-foreground">
                {t("inventory.outOfStock")}
              </p>
              <p class="font-display text-xl font-semibold text-ink">
                {outOfStock.length}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
