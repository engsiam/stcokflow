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
import { suppliers } from "../../data/suppliers.ts";
import { expenses } from "../../data/expenses.ts";
import type { JSX } from "preact";

function StatCard(
  { icon, label, value, sub, color, href }: {
    icon: string;
    label: string;
    value: string;
    sub?: string;
    color?: string;
    href?: string;
  },
) {
  const iconBg = color ? `${color}/10 ${color}` : "bg-green/10 text-green";
  const Tag = href ? "a" : "div";
  return (
    <Tag
      {...(href ? { href } : {})}
      class={`block rounded-2xl border border-ink/5 bg-background p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
        href ? "cursor-pointer" : ""
      }`}
    >
      <div class="flex items-start justify-between">
        <span
          class={`grid h-11 w-11 place-items-center rounded-xl ${iconBg}`}
        >
          <Icon path={icon} size={20} />
        </span>
        {sub && (
          <span class="text-[11px] font-semibold text-muted-foreground">
            {sub}
          </span>
        )}
      </div>
      <p class="mt-4 text-xs font-medium text-muted-foreground">{label}</p>
      <p class="mt-1 font-display text-sm font-semibold text-ink md:text-2xl">
        {value}
      </p>
    </Tag>
  );
}

function tableHead(label: string, hidden?: string): JSX.Element {
  const cls = hidden
    ? `px-6 py-3.5 font-medium ${hidden}`
    : "px-6 py-3.5 font-medium";
  return <th class={cls}>{label}</th>;
}

export default function DashboardOverview() {
  const today = new Date().toISOString().slice(0, 10);
  const { totalRevenue } = getSalesSummary();

  const todaySales = sales
    .filter((s) => s.soldAt === today)
    .reduce((s, x) => s + x.totalAmount, 0);
  const todayProfit = sales
    .filter((s) => s.soldAt === today)
    .reduce((s, x) => s + x.profit, 0);

  const totalCustomerDue = customers.reduce((s, c) => s + c.dueAmount, 0);
  const totalSupplierDue = suppliers.reduce(
    (s, sup) => s + sup.outstandingPayment,
    0,
  );

  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const totalPurchases = purchases.reduce((s, p) => s + p.totalCost, 0);
  const cashBalance = totalRevenue - totalPurchases - totalExpenses;

  const lowStock = lowStockProducts;
  const outOfStock = outOfStockProducts;

  const recentSales = [...sales]
    .sort((a, b) => new Date(b.soldAt).getTime() - new Date(a.soldAt).getTime())
    .slice(0, 5);
  const recentExpenses = [...expenses]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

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

      {lowStock.length + outOfStock.length > 0 && (
        <div class="mb-6 rounded-2xl border border-gold/20 bg-gold/5 p-4 shadow-sm">
          <div class="flex items-center gap-2.5">
            <span class="grid h-8 w-8 place-items-center rounded-lg bg-gold/10 text-gold">
              <Icon path={Icons.alertTriangle} size={18} />
            </span>
            <div>
              <h3 class="text-sm font-semibold text-ink">
                {t("dashboard.lowStockAlert")}
              </h3>
              <p class="text-xs text-muted-foreground">
                {lowStock.length + outOfStock.length} {t("product.title")} —
                {" "}
                {lowStock.length} {t("inventory.lowStock").toLowerCase()},{" "}
                {outOfStock.length} {t("inventory.outOfStock").toLowerCase()}
              </p>
            </div>
            <a
              href="/dashboard/inventory"
              class="ml-auto inline-flex h-8 items-center rounded-xl bg-green px-3.5 text-[11px] font-bold text-white transition hover:bg-green/90"
            >
              {t("common.inventoryShort")}
            </a>
          </div>
        </div>
      )}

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
              icon: Icons.expenses,
              label: t("nav.expenses"),
              color: "text-purple-500",
              bg: "bg-purple-50",
              href: "/dashboard/expenses",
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

      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        <StatCard
          icon={Icons.sales}
          label={t("dashboard.todaySales")}
          value={formatBDT(todaySales)}
          color="text-green"
          href="/dashboard/sales"
        />
        <StatCard
          icon={Icons.trendsUp}
          label={t("dashboard.todayProfit")}
          value={formatBDT(todayProfit)}
          color="text-green"
          href="/dashboard/reports"
        />
        <StatCard
          icon={Icons.dollar}
          label={t("dashboard.cashBalance")}
          value={formatBDT(cashBalance)}
          color={cashBalance >= 0 ? "text-green" : "text-rose-600"}
        />
        <StatCard
          icon={Icons.customers}
          label={t("dashboard.customerDue")}
          value={formatBDT(totalCustomerDue)}
          color={totalCustomerDue > 0 ? "text-rose-600" : "text-green"}
          href="/dashboard/customers"
        />
        <StatCard
          icon={Icons.suppliers}
          label={t("dashboard.supplierDue")}
          value={formatBDT(totalSupplierDue)}
          color={totalSupplierDue > 0 ? "text-gold" : "text-green"}
          href="/dashboard/suppliers"
        />
        <StatCard
          icon={Icons.alertTriangle}
          label={t("inventory.lowStock")}
          value={formatNumber(lowStock.length + outOfStock.length)}
          color="text-gold"
          href="/dashboard/inventory"
        />
      </div>

      <div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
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
            <table class="w-full text-left text-xs md:text-sm">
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
              <Icon path={Icons.expenses} size={20} />
              <h2 class="font-display text-base font-semibold text-ink">
                {t("expenses.title")}
              </h2>
            </div>
            <a
              href="/dashboard/expenses"
              class="text-xs font-semibold text-green transition hover:text-green/80"
            >
              {t("common.add")}
            </a>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs md:text-sm">
              <thead>
                <tr class="border-b border-ink/5 bg-[#F8F9FB] text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {tableHead(t("common.slNo"), "w-12 px-4")}
                  {tableHead(t("expenses.description"))}
                  {tableHead(t("expenses.amount"))}
                  {tableHead(t("common.date"), "hidden md:table-cell")}
                </tr>
              </thead>
              <tbody>
                {recentExpenses.map((ex, i, arr) => (
                  <tr
                    class={`border-b border-ink/5 transition-colors hover:bg-[#F8F9FB] ${
                      i === arr.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <td class="w-12 px-4 py-4 text-xs text-muted-foreground">
                      {i + 1}
                    </td>
                    <td class="px-6 py-4 font-medium text-ink">
                      {ex.description}
                    </td>
                    <td class="px-6 py-4 font-medium text-ink">
                      {formatBDT(ex.amount)}
                    </td>
                    <td class="hidden px-6 py-4 text-xs text-muted-foreground md:table-cell">
                      {ex.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-xl bg-green/10 text-green">
              <Icon path={Icons.sales} size={20} />
            </span>
            <div>
              <p class="text-xs text-muted-foreground">
                {t("dashboard.monthlySales")}
              </p>
              <p class="font-display text-sm font-semibold text-ink md:text-xl">
                {formatBDT(totalRevenue)}
              </p>
            </div>
          </div>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-500">
              <Icon path={Icons.package} size={20} />
            </span>
            <div>
              <p class="text-xs text-muted-foreground">
                {t("dashboard.totalProducts")}
              </p>
              <p class="font-display text-sm font-semibold text-ink md:text-xl">
                {products.length}
              </p>
            </div>
          </div>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <div class="flex items-center gap-3">
            <span class="grid h-10 w-10 place-items-center rounded-xl bg-purple-50 text-purple-500">
              <Icon path={Icons.expenses} size={20} />
            </span>
            <div>
              <p class="text-xs text-muted-foreground">
                {t("expenses.totalExpenses")}
              </p>
              <p class="font-display text-sm font-semibold text-ink md:text-xl">
                {formatBDT(totalExpenses)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
