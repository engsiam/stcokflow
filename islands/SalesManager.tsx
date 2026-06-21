import { useState } from "preact/hooks";
import { Modal } from "./Modal.tsx";
import { t } from "../utils/i18n.ts";
import { Icon, Icons } from "../components/layout/Icons.tsx";
import { formatBDT } from "../utils/currency.ts";
import { sales as initialSales } from "../data/sales.ts";
import { customers } from "../data/customers.ts";
import { products } from "../data/products.ts";
import type { Sale, SaleItem } from "../types/sale.ts";

export default function SalesManager() {
  const [items, setItems] = useState<Sale[]>(initialSales);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Sale | null>(null);
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [lineItem, setLineItem] = useState({
    productId: "",
    quantity: 1,
    unitPrice: 0,
  });
  const [lineItems, setLineItems] = useState<SaleItem[]>([]);

  const { totalRevenue, totalProfit, totalOrders } = getSalesSummaryFrom(items);

  function getSalesSummaryFrom(saleList: Sale[]) {
    const revenue = saleList.reduce((s, r) => s + r.totalAmount, 0);
    const profit = saleList.reduce((s, r) => s + r.profit, 0);
    return {
      totalRevenue: revenue,
      totalProfit: profit,
      totalOrders: saleList.length,
    };
  }

  function openCreate() {
    const nextNum = String(items.length + 1).padStart(4, "0");
    setInvoiceNumber(`INV-2026-${nextNum}`);
    setCustomerName("");
    setLineItems([]);
    setLineItem({ productId: "", quantity: 1, unitPrice: 0 });
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(item: Sale) {
    setInvoiceNumber(item.invoiceNumber);
    setCustomerName(item.customerName);
    setLineItems(item.items);
    setLineItem({ productId: "", quantity: 1, unitPrice: 0 });
    setEditing(item);
    setModalOpen(true);
  }

  function addLineItem() {
    if (!lineItem.productId) return;
    const product = products.find((p) => p.id === lineItem.productId);
    if (!product) return;
    setLineItems((prev) => [...prev, {
      productId: lineItem.productId,
      productName: product.name,
      quantity: lineItem.quantity,
      unitPrice: lineItem.unitPrice || product.sellingPrice,
      costPrice: product.costPrice,
    }]);
    setLineItem({ productId: "", quantity: 1, unitPrice: 0 });
  }

  function removeLineItem(idx: number) {
    setLineItems((prev) => prev.filter((_, i) => i !== idx));
  }

  function handleSave() {
    const totalAmount = lineItems.reduce(
      (s, li) => s + li.quantity * li.unitPrice,
      0,
    );
    const profit = lineItems.reduce(
      (s, li) => s + li.quantity * (li.unitPrice - li.costPrice),
      0,
    );
    const now = new Date().toISOString().slice(0, 10);
    if (editing) {
      setItems((prev) =>
        prev.map((sale) =>
          sale.id === editing.id
            ? {
              ...sale,
              customerName,
              items: lineItems,
              totalAmount,
              profit,
              soldAt: now,
            }
            : sale
        )
      );
    } else {
      const newItem: Sale = {
        id: "sal" + Date.now(),
        invoiceNumber,
        customerName,
        items: lineItems,
        totalAmount,
        profit,
        soldAt: now,
      };
      setItems((prev) => [newItem, ...prev]);
    }
    setModalOpen(false);
    setEditing(null);
  }

  function handleDelete(item: Sale) {
    if (confirm(t("common.delete") + " " + item.invoiceNumber + "?")) {
      setItems((prev) => prev.filter((s) => s.id !== item.id));
    }
  }

  const stats = { totalRevenue, totalProfit, totalOrders };

  return (
    <>
      <div class="mb-6 flex items-center justify-between">
        <div>
          <h1 class="font-display text-lg font-semibold text-ink lg:text-xl">
            {t("sales.title")}
          </h1>
          <p class="text-xs text-muted-foreground">{t("sales.records")}</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          class="inline-flex h-9 items-center gap-1.5 rounded-full bg-green px-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-green/90"
        >
          <Icon path={Icons.plus} size={14} /> {t("sales.title")}
        </button>
      </div>

      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-green/10 text-green">
            <Icon path={Icons.dollar} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("sales.summary")}
          </p>
          <p class="mt-1 font-display text-sm font-semibold text-ink md:text-2xl">
            {formatBDT(stats.totalRevenue)}
          </p>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold">
            <Icon path={Icons.trendsUp} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("dashboard.monthlyProfit")}
          </p>
          <p class="mt-1 font-display text-sm font-semibold text-ink md:text-2xl">
            {formatBDT(stats.totalProfit)}
          </p>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-500">
            <Icon path={Icons.shoppingBag} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("purchase.title")}
          </p>
          <p class="mt-1 font-display text-sm font-semibold text-ink md:text-2xl">
            {stats.totalOrders}
          </p>
        </div>
      </div>

      <div class="mt-8 overflow-hidden rounded-2xl border border-ink/5 bg-background shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs md:text-sm">
            <thead>
              <tr class="border-b border-ink/5 bg-[#F8F9FB] text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <th class="w-12 px-4 py-3.5 font-medium">{t("common.slNo")}</th>
                <th class="px-6 py-3.5 font-medium">{t("sales.invoice")}</th>
                <th class="hidden px-6 py-3.5 font-medium sm:table-cell">
                  {t("customer.title")}
                </th>
                <th class="px-6 py-3.5 font-medium">{t("common.amount")}</th>
                <th class="hidden px-6 py-3.5 font-medium md:table-cell">
                  {t("common.date")}
                </th>
                <th class="px-6 py-3.5 font-medium">{t("common.actions")}</th>
              </tr>
            </thead>
            <tbody>
              {items.map((s, i, arr) => (
                <tr
                  class={`border-b border-ink/5 transition-colors hover:bg-[#F8F9FB] ${
                    i === arr.length - 1 ? "border-b-0" : ""
                  }`}
                >
                  <td class="w-12 px-4 py-4 text-xs text-muted-foreground">
                    {i + 1}
                  </td>
                  <td class="px-6 py-4 font-medium text-ink">
                    {s.invoiceNumber}
                  </td>
                  <td class="hidden px-6 py-4 text-muted-foreground sm:table-cell">
                    {s.customerName}
                  </td>
                  <td class="px-6 py-4 text-muted-foreground">
                    {formatBDT(s.totalAmount)}
                  </td>
                  <td class="hidden px-6 py-4 text-xs text-muted-foreground md:table-cell">
                    {s.soldAt}
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(s)}
                        class="grid h-7 w-7 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-sand/60 hover:text-ink"
                      >
                        <Icon path={Icons.edit} size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(s)}
                        class="grid h-7 w-7 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Icon path={Icons.trash} size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? t("sales.editSale") : t("sales.recordSale")}
        size="xl"
      >
        <div class="grid gap-4 sm:grid-cols-3">
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("sales.invoice")}
            </label>
            <input
              type="text"
              value={invoiceNumber}
              onInput={(e) =>
                setInvoiceNumber((e.target as HTMLInputElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("customer.title")}
            </label>
            <input
              type="text"
              value={customerName}
              onInput={(e) =>
                setCustomerName((e.target as HTMLInputElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
              list="customers-list"
            />
            <datalist id="customers-list">
              {customers.map((c) => <option key={c.id} value={c.name} />)}
            </datalist>
          </div>
        </div>

        <div class="mt-5 border-t border-ink/5 pt-5">
          <p class="mb-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {t("common.lineItems")}
          </p>
          {lineItems.map((li, idx) => (
            <div class="mb-2 flex items-center gap-2 rounded-lg bg-[#F8F9FB] px-3 py-2 text-sm">
              <span class="flex-1 font-medium text-ink">{li.productName}</span>
              <span class="text-muted-foreground">x{li.quantity}</span>
              <span class="font-medium text-ink">
                {formatBDT(li.unitPrice)}
              </span>
              <button
                type="button"
                onClick={() => removeLineItem(idx)}
                class="grid h-6 w-6 place-items-center rounded text-muted-foreground hover:text-rose-600"
              >
                <Icon path={Icons.x} size={12} />
              </button>
            </div>
          ))}
          <div class="mt-3 flex items-end gap-2">
            <div class="flex-1">
              <label class="mb-1 block text-xs font-medium text-muted-foreground">
                {t("common.product")}
              </label>
              <select
                value={lineItem.productId}
                onChange={(e) => {
                  const pid = (e.target as HTMLSelectElement).value;
                  const prod = products.find((p) => p.id === pid);
                  setLineItem({
                    productId: pid,
                    quantity: 1,
                    unitPrice: prod?.sellingPrice || 0,
                  });
                }}
                class="w-full rounded-xl border border-ink/10 px-3 py-2 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
              >
                <option value="">{t("common.select")}</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div class="w-20">
              <label class="mb-1 block text-xs font-medium text-muted-foreground">
                {t("common.qty")}
              </label>
              <input
                type="number"
                value={lineItem.quantity}
                onInput={(e) =>
                  setLineItem((prev) => ({
                    ...prev,
                    quantity: Number((e.target as HTMLInputElement).value),
                  }))}
                class="w-full rounded-xl border border-ink/10 px-3 py-2 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
              />
            </div>
            <div class="w-24">
              <label class="mb-1 block text-xs font-medium text-muted-foreground">
                {t("common.price")}
              </label>
              <input
                type="number"
                value={lineItem.unitPrice || ""}
                onInput={(e) =>
                  setLineItem((prev) => ({
                    ...prev,
                    unitPrice: Number((e.target as HTMLInputElement).value),
                  }))}
                class="w-full rounded-xl border border-ink/10 px-3 py-2 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
              />
            </div>
            <button
              type="button"
              onClick={addLineItem}
              class="mb-0.5 grid h-9 w-9 place-items-center rounded-xl bg-green/10 text-green hover:bg-green/20"
            >
              <Icon path={Icons.plus} size={16} />
            </button>
          </div>
        </div>

        <div class="mt-5 flex items-center justify-between border-t border-ink/5 pt-5">
          <span class="text-sm font-semibold text-ink">
            {t("common.total")}: {formatBDT(lineItems.reduce((s, li) =>
              s + li.quantity * li.unitPrice, 0))}
          </span>
          <div class="flex gap-3">
            <button
              type="button"
              onClick={() =>
                setModalOpen(false)}
              class="inline-flex h-9 items-center rounded-xl border border-ink/10 px-5 text-xs font-semibold text-ink transition hover:bg-sand/60"
            >
              {t("common.cancel")}
            </button>
            <button
              type="button"
              onClick={handleSave}
              class="inline-flex h-9 items-center rounded-xl bg-green px-5 text-xs font-bold text-white transition hover:bg-green/90"
            >
              {t("common.save")}
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
