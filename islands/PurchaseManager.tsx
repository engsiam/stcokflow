import { useState } from "preact/hooks";
import { Modal } from "./Modal.tsx";
import { t } from "../utils/i18n.ts";
import { Icon, Icons } from "../components/layout/Icons.tsx";
import { formatBDT } from "../utils/currency.ts";
import { purchases as initialPurchases } from "../data/purchases.ts";
import { suppliers } from "../data/suppliers.ts";
import { products } from "../data/products.ts";
import type {
  PurchaseItem,
  PurchaseOrder,
  PurchaseStatus,
} from "../types/purchase.ts";

const statusColors: Record<string, string> = {
  received: "bg-green/10 text-green border-green/15",
  pending: "bg-gold/10 text-gold border-gold/20",
  cancelled: "bg-rose-50 text-rose-600 border-rose-200",
};

export default function PurchaseManager() {
  const [items, setItems] = useState<PurchaseOrder[]>(initialPurchases);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PurchaseOrder | null>(null);
  const [orderNumber, setOrderNumber] = useState("");
  const [supplierId, setSupplierId] = useState("");
  const [status, setStatus] = useState<PurchaseStatus>("pending");
  const [lineItem, setLineItem] = useState({
    productId: "",
    quantity: 1,
    unitCost: 0,
  });
  const [lineItems, setLineItems] = useState<PurchaseItem[]>([]);

  function openCreate() {
    const nextNum = String(items.length + 1).padStart(4, "0");
    setOrderNumber(`PO-2026-${nextNum}`);
    setSupplierId(suppliers[0]?.id || "");
    setStatus("pending");
    setLineItems([]);
    setLineItem({ productId: "", quantity: 1, unitCost: 0 });
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(item: PurchaseOrder) {
    setOrderNumber(item.orderNumber);
    setSupplierId(item.supplierId);
    setStatus(item.status);
    setLineItems(item.items);
    setLineItem({ productId: "", quantity: 1, unitCost: 0 });
    setEditing(item);
    setModalOpen(true);
  }

  function addLineItem() {
    if (!lineItem.productId) return;
    const product = products.find((p) => p.id === lineItem.productId);
    setLineItems((
      prev,
    ) => [...prev, { ...lineItem, productName: product?.name || "" }]);
    setLineItem({ productId: "", quantity: 1, unitCost: 0 });
  }

  function removeLineItem(idx: number) {
    setLineItems((prev) => prev.filter((_, i) => i !== idx));
  }

  function handleSave() {
    const totalCost = lineItems.reduce(
      (s, li) => s + li.quantity * li.unitCost,
      0,
    );
    const now = new Date().toISOString().slice(0, 10);
    if (editing) {
      setItems((prev) =>
        prev.map((po) =>
          po.id === editing.id
            ? {
              ...po,
              supplierId,
              items: lineItems,
              totalCost,
              status,
              orderedAt: now,
            }
            : po
        )
      );
    } else {
      const newItem: PurchaseOrder = {
        id: "po" + Date.now(),
        orderNumber,
        supplierId,
        items: lineItems,
        totalCost,
        status,
        orderedAt: now,
      };
      setItems((prev) => [newItem, ...prev]);
    }
    setModalOpen(false);
    setEditing(null);
  }

  return (
    <>
      <div class="mb-6 flex items-center justify-between">
        <div>
          <h1 class="font-display text-lg font-semibold text-ink lg:text-xl">
            {t("purchase.title")}
          </h1>
          <p class="text-xs text-muted-foreground">{t("purchase.orderList")}</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          class="inline-flex h-9 items-center gap-1.5 rounded-full bg-green px-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-green/90"
        >
          <Icon path={Icons.plus} size={14} /> {t("purchase.newOrder")}
        </button>
      </div>

      <div class="overflow-hidden rounded-2xl border border-ink/5 bg-background shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs md:text-sm">
            <thead>
              <tr class="border-b border-ink/5 bg-[#F8F9FB] text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <th class="w-12 px-4 py-3.5 font-medium">{t("common.slNo")}</th>
                <th class="px-6 py-3.5 font-medium">
                  {t("purchase.orderList")}
                </th>
                <th class="hidden px-6 py-3.5 font-medium sm:table-cell">
                  {t("common.status")}
                </th>
                <th class="px-6 py-3.5 font-medium">
                  {t("purchase.totalCost")}
                </th>
                <th class="hidden px-6 py-3.5 font-medium md:table-cell">
                  {t("common.date")}
                </th>
                <th class="px-6 py-3.5 font-medium">{t("common.actions")}</th>
              </tr>
            </thead>
            <tbody>
              {items.map((po, i, arr) => (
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
                      {t(`purchase.${po.status}`)}
                    </span>
                  </td>
                  <td class="px-6 py-4 font-medium text-ink">
                    {formatBDT(po.totalCost)}
                  </td>
                  <td class="hidden px-6 py-4 text-xs text-muted-foreground md:table-cell">
                    {po.orderedAt}
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(po)}
                        class="grid h-7 w-7 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-sand/60 hover:text-ink"
                      >
                        <Icon path={Icons.edit} size={14} />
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
        title={editing ? t("purchase.editOrder") : t("purchase.newOrder")}
        size="xl"
      >
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("common.orderNumber")}
            </label>
            <input
              type="text"
              value={orderNumber}
              onInput={(e) =>
                setOrderNumber((e.target as HTMLInputElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("product.supplier")}
            </label>
            <select
              value={supplierId}
              onChange={(e) =>
                setSupplierId((e.target as HTMLSelectElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            >
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("common.status")}
            </label>
            <select
              value={status}
              onChange={(e) =>
                setStatus(
                  (e.target as HTMLSelectElement).value as PurchaseStatus,
                )}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            >
              <option value="pending">{t("purchase.pending")}</option>
              <option value="received">{t("purchase.received")}</option>
              <option value="cancelled">{t("purchase.cancelled")}</option>
            </select>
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
              <span class="font-medium text-ink">{formatBDT(li.unitCost)}</span>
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
                    unitCost: prod?.costPrice || 0,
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
                {t("common.unitCost")}
              </label>
              <input
                type="number"
                value={lineItem.unitCost || ""}
                onInput={(e) =>
                  setLineItem((prev) => ({
                    ...prev,
                    unitCost: Number((e.target as HTMLInputElement).value),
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
            {t("purchase.totalCost")}: {formatBDT(lineItems.reduce((s, li) =>
              s + li.quantity * li.unitCost, 0))}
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
