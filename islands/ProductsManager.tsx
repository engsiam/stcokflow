import { useState } from "preact/hooks";
import { Modal } from "./Modal.tsx";
import { t } from "../utils/i18n.ts";
import { Icon, Icons } from "../components/layout/Icons.tsx";
import { formatBDT } from "../utils/currency.ts";
import { categories, products as initialProducts } from "../data/products.ts";
import type { Product, ProductStatus } from "../types/product.ts";

const emptyForm: Omit<Product, "id" | "createdAt" | "updatedAt"> = {
  name: "",
  sku: "",
  barcode: "",
  category: "",
  brand: "",
  costPrice: 0,
  sellingPrice: 0,
  stockQuantity: 0,
  supplierId: "",
  status: "active",
};

function formatStatus(status: string): { label: string; style: string } {
  switch (status) {
    case "active":
      return {
        label: t("common.active"),
        style: "bg-green/10 text-green border-green/15",
      };
    case "out_of_stock":
      return {
        label: t("inventory.outOfStock"),
        style: "bg-rose-50 text-rose-600 border-rose-200",
      };
    default:
      return {
        label: t("common.inactive"),
        style: "bg-sand/60 text-muted-foreground border-ink/10",
      };
  }
}

export default function ProductsManager() {
  const [items, setItems] = useState<Product[]>(initialProducts);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null);

  function openCreate() {
    setForm(emptyForm);
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(item: Product) {
    setForm({
      name: item.name,
      sku: item.sku,
      barcode: item.barcode,
      category: item.category,
      brand: item.brand,
      costPrice: item.costPrice,
      sellingPrice: item.sellingPrice,
      stockQuantity: item.stockQuantity,
      supplierId: item.supplierId,
      status: item.status,
    });
    setEditing(item);
    setModalOpen(true);
  }

  function handleSave() {
    if (editing) {
      setItems((prev) =>
        prev.map((p) =>
          p.id === editing.id
            ? {
              ...p,
              ...form,
              updatedAt: new Date().toISOString().slice(0, 10),
            }
            : p
        )
      );
    } else {
      const newItem: Product = {
        id: "p" + Date.now(),
        ...form,
        createdAt: new Date().toISOString().slice(0, 10),
        updatedAt: new Date().toISOString().slice(0, 10),
      };
      setItems((prev) => [newItem, ...prev]);
    }
    setModalOpen(false);
    setEditing(null);
  }

  function confirmDelete() {
    if (deleteTarget) {
      setItems((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      setDeleteTarget(null);
    }
  }

  function updateField(key: keyof typeof form, value: string | number) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <>
      <div class="mb-6 flex items-center justify-between">
        <div>
          <h1 class="font-display text-lg font-semibold text-ink lg:text-xl">
            {t("product.title")}
          </h1>
          <p class="text-xs text-muted-foreground">{t("product.subtitle")}</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          class="inline-flex h-9 items-center gap-1.5 rounded-full bg-green px-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-green/90"
        >
          <Icon path={Icons.plus} size={14} /> {t("product.addProduct")}
        </button>
      </div>

      <div class="overflow-hidden rounded-2xl border border-ink/5 bg-background shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs md:text-sm">
            <thead>
              <tr class="border-b border-ink/5 bg-[#F8F9FB] text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <th class="w-12 px-4 py-3.5 font-medium">{t("common.slNo")}</th>
                <th class="px-6 py-3.5 font-medium">{t("product.name")}</th>
                <th class="hidden px-6 py-3.5 font-medium sm:table-cell">
                  {t("product.category")}
                </th>
                <th class="px-6 py-3.5 font-medium">
                  {t("product.sellingPrice")}
                </th>
                <th class="px-6 py-3.5 font-medium">{t("product.stockQty")}</th>
                <th class="px-6 py-3.5 font-medium">{t("common.status")}</th>
                <th class="px-6 py-3.5 font-medium">{t("common.actions")}</th>
              </tr>
            </thead>
            <tbody>
              {items.map((p, i, arr) => {
                const stockColor = p.stockQuantity === 0
                  ? "text-rose-600"
                  : p.stockQuantity < 10
                  ? "text-gold"
                  : "text-ink";
                const statusInfo = formatStatus(p.status);
                return (
                  <tr
                    class={`border-b border-ink/5 transition-colors hover:bg-[#F8F9FB] ${
                      i === arr.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <td class="w-12 px-4 py-4 text-xs text-muted-foreground">
                      {i + 1}
                    </td>
                    <td class="px-6 py-4">
                      <div class="flex items-center gap-3">
                        <span class="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-green/10 text-green">
                          <Icon path={Icons.package} size={16} />
                        </span>
                        <span class="font-medium text-ink">{p.name}</span>
                      </div>
                    </td>
                    <td class="hidden px-6 py-4 text-muted-foreground sm:table-cell">
                      {p.category}
                    </td>
                    <td class="px-6 py-4 font-medium text-ink">
                      {formatBDT(p.sellingPrice)}
                    </td>
                    <td class="px-6 py-4">
                      <span class={`font-medium ${stockColor}`}>
                        {p.stockQuantity}
                      </span>
                      {p.stockQuantity > 0 && p.stockQuantity < 10 && (
                        <span class="ml-1.5 inline-block rounded-full bg-gold/10 px-2 py-0.5 text-[10px] font-semibold text-gold">
                          {t("common.lowStock")}
                        </span>
                      )}
                      {p.stockQuantity === 0 && (
                        <span class="ml-1.5 inline-block rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-600">
                          {t("inventory.outOfStock")}
                        </span>
                      )}
                    </td>
                    <td class="px-6 py-4">
                      <span
                        class={`inline-block rounded-full border px-3 py-1 text-[11px] font-semibold ${statusInfo.style}`}
                      >
                        {statusInfo.label}
                      </span>
                    </td>
                    <td class="px-6 py-4">
                      <div class="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(p)}
                          class="grid h-7 w-7 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-sand/60 hover:text-ink"
                        >
                          <Icon path={Icons.edit} size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(p)}
                          class="grid h-7 w-7 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Icon path={Icons.trash} size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing
          ? t("product.editProduct") || "Edit Product"
          : t("product.addProduct")}
        size="lg"
      >
        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("product.name")}
            </label>
            <input
              type="text"
              value={form.name}
              onInput={(e) =>
                updateField("name", (e.target as HTMLInputElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("common.sku")}
            </label>
            <input
              type="text"
              value={form.sku}
              onInput={(e) =>
                updateField("sku", (e.target as HTMLInputElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("product.category")}
            </label>
            <select
              value={form.category}
              onChange={(e) =>
                updateField("category", (e.target as HTMLSelectElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            >
              <option value="">{t("common.select")}</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("product.sellingPrice")}
            </label>
            <input
              type="number"
              value={form.sellingPrice || ""}
              onInput={(e) =>
                updateField(
                  "sellingPrice",
                  Number((e.target as HTMLInputElement).value),
                )}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("product.costPrice")}
            </label>
            <input
              type="number"
              value={form.costPrice || ""}
              onInput={(e) =>
                updateField(
                  "costPrice",
                  Number((e.target as HTMLInputElement).value),
                )}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("product.stockQty")}
            </label>
            <input
              type="number"
              value={form.stockQuantity || ""}
              onInput={(e) =>
                updateField(
                  "stockQuantity",
                  Number((e.target as HTMLInputElement).value),
                )}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("common.status")}
            </label>
            <select
              value={form.status}
              onChange={(e) =>
                updateField(
                  "status",
                  (e.target as HTMLSelectElement).value as ProductStatus,
                )}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            >
              <option value="active">{t("common.active")}</option>
              <option value="inactive">{t("common.inactive")}</option>
              <option value="out_of_stock">{t("inventory.outOfStock")}</option>
            </select>
          </div>
        </div>
        <div class="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setModalOpen(false)}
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
      </Modal>

      <Modal
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title={t("common.confirmDelete") || "Confirm Delete"}
        size="sm"
      >
        <p class="text-sm text-muted-foreground">
          {t("common.deleteWarning") || "Are you sure you want to delete"}{" "}
          <strong>{deleteTarget?.name}</strong>?
        </p>
        <div class="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setDeleteTarget(null)}
            class="inline-flex h-9 items-center rounded-xl border border-ink/10 px-5 text-xs font-semibold text-ink transition hover:bg-sand/60"
          >
            {t("common.cancel")}
          </button>
          <button
            type="button"
            onClick={confirmDelete}
            class="inline-flex h-9 items-center rounded-xl bg-rose-600 px-5 text-xs font-bold text-white transition hover:bg-rose-700"
          >
            {t("common.delete") || "Delete"}
          </button>
        </div>
      </Modal>
    </>
  );
}
