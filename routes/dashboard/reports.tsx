import { t } from "../../utils/i18n.ts";
import { Icon, Icons } from "../../components/layout/Icons.tsx";
import { getSalesSummary, sales } from "../../data/sales.ts";
import { products } from "../../data/products.ts";
import { formatBDT } from "../../utils/currency.ts";

export default function ReportsPage() {
  const { totalRevenue, totalProfit } = getSalesSummary();
  const totalStockValue = products.reduce(
    (s, p) => s + p.costPrice * p.stockQuantity,
    0,
  );

  return (
    <>
      <div class="mb-6 flex items-center justify-between">
        <div>
          <h1 class="font-display text-lg font-semibold text-ink lg:text-xl">
            {t("reports.title")}
          </h1>
          <p class="text-xs text-muted-foreground">{t("common.overview")}</p>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/10 px-4 text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground transition hover:bg-sand/60"
          >
            <Icon path={Icons.download} size={14} /> {t("common.export")}
          </button>
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-green/10 text-green">
            <Icon path={Icons.dollar} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("sales.summary")}
          </p>
          <p class="mt-1 font-display text-2xl font-semibold text-ink">
            {formatBDT(totalRevenue)}
          </p>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold">
            <Icon path={Icons.trendsUp} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("dashboard.monthlyProfit")}
          </p>
          <p class="mt-1 font-display text-2xl font-semibold text-ink">
            {formatBDT(totalProfit)}
          </p>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-500">
            <Icon path={Icons.inventory} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("inventory.stockValue")}
          </p>
          <p class="mt-1 font-display text-2xl font-semibold text-ink">
            {formatBDT(totalStockValue)}
          </p>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-rose-50 text-rose-600">
            <Icon path={Icons.purchase} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("reports.purchase")}
          </p>
          <p class="mt-1 font-display text-2xl font-semibold text-ink">12</p>
        </div>
      </div>

      <div class="mt-8 overflow-hidden rounded-2xl border border-ink/5 bg-background shadow-sm">
        <div class="border-b border-ink/5 px-6 py-4">
          <h2 class="font-display text-base font-semibold text-ink">
            {t("reports.sales")}
          </h2>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead>
              <tr class="border-b border-ink/5 bg-[#F8F9FB] text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <th class="px-6 py-3.5 font-medium">{t("sales.invoice")}</th>
                <th class="hidden px-6 py-3.5 font-medium sm:table-cell">
                  {t("customer.title")}
                </th>
                <th class="px-6 py-3.5 font-medium">{t("sales.summary")}</th>
                <th class="hidden px-6 py-3.5 font-medium md:table-cell">
                  {t("dashboard.monthlyProfit")}
                </th>
                <th class="px-6 py-3.5 font-medium">{t("common.filter")}</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((s, i, arr) => (
                <tr
                  class={`border-b border-ink/5 transition-colors hover:bg-[#F8F9FB] ${
                    i === arr.length - 1 ? "border-b-0" : ""
                  }`}
                >
                  <td class="px-6 py-4 font-medium text-ink">
                    {s.invoiceNumber}
                  </td>
                  <td class="hidden px-6 py-4 text-muted-foreground sm:table-cell">
                    {s.customerName}
                  </td>
                  <td class="px-6 py-4 font-medium text-ink">
                    {formatBDT(s.totalAmount)}
                  </td>
                  <td class="hidden px-6 py-4 font-medium text-green md:table-cell">
                    {formatBDT(s.profit)}
                  </td>
                  <td class="px-6 py-4 text-xs text-muted-foreground">
                    {s.soldAt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
