import { useState } from "preact/hooks";
import { Modal } from "./Modal.tsx";
import { t } from "../utils/i18n.ts";
import { Icon, Icons } from "../components/layout/Icons.tsx";
import { products as allProducts } from "../data/products.ts";
import type { Product } from "../types/product.ts";

export default function InventoryManager() {
  const [products, setProducts] = useState<Product[]>(allProducts);
  const [editingItem, setEditingItem] = useState<Product | null>(null);
  const [stockQty, setStockQty] = useState(0);

  const lowStock = products.filter((p) =>
    p.stockQuantity > 0 && p.stockQuantity <= 10
  );
  const outOfStock = products.filter((p) => p.stockQuantity === 0);

  const stats = {
    total: products.length,
    inStock: products.filter((p) => p.stockQuantity > 10).length,
    lowStock: lowStock.length,
    outOfStock: outOfStock.length,
  };

  function openEdit(item: Product) {
    setEditingItem(item);
    setStockQty(item.stockQuantity);
  }

  function handleSaveStock() {
    if (editingItem) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingItem.id
            ? {
              ...p,
              stockQuantity: stockQty,
              updatedAt: new Date().toISOString().slice(0, 10),
            }
            : p
        )
      );
      setEditingItem(null);
    }
  }

  return (
    <>
      <div class="mb-6 flex items-center justify-between">
        <div>
          <h1 class="font-display text-lg font-semibold text-ink lg:text-xl">
            {t("inventory.title")}
          </h1>
          <p class="text-xs text-muted-foreground">{t("inventory.subtitle")}</p>
        </div>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-500">
            <Icon path={Icons.package} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("dashboard.totalProducts")}
          </p>
          <p class="mt-1 font-display text-2xl font-semibold text-ink">
            {stats.total}
          </p>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-green/10 text-green">
            <Icon path={Icons.package} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("inventory.currentStock")}
          </p>
          <p class="mt-1 font-display text-2xl font-semibold text-ink">
            {stats.inStock}
          </p>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold">
            <Icon path={Icons.alertTriangle} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("inventory.lowStock")}
          </p>
          <p class="mt-1 font-display text-2xl font-semibold text-ink">
            {stats.lowStock}
          </p>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-rose-50 text-rose-600">
            <Icon path={Icons.package} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("inventory.outOfStock")}
          </p>
          <p class="mt-1 font-display text-2xl font-semibold text-ink">
            {stats.outOfStock}
          </p>
        </div>
      </div>

      <div class="mt-8 overflow-hidden rounded-2xl border border-ink/5 bg-background shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm">
            <thead>
              <tr class="border-b border-ink/5 bg-[#F8F9FB] text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <th class="px-6 py-3.5 font-medium">{t("product.name")}</th>
                <th class="hidden px-6 py-3.5 font-medium sm:table-cell">
                  {t("product.sku")}
                </th>
                <th class="hidden px-6 py-3.5 font-medium md:table-cell">
                  {t("product.category")}
                </th>
                <th class="px-6 py-3.5 font-medium">{t("product.stockQty")}</th>
                <th class="hidden px-6 py-3.5 font-medium lg:table-cell">
                  {t("common.status")}
                </th>
                <th class="px-6 py-3.5 font-medium">{t("common.actions")}</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p, i, arr) => {
                const stockColor = p.stockQuantity === 0
                  ? "text-rose-600"
                  : p.stockQuantity < 10
                  ? "text-gold"
                  : "text-green";
                const stockBg = p.stockQuantity === 0
                  ? "bg-rose-50"
                  : p.stockQuantity < 10
                  ? "bg-gold/10"
                  : "bg-green/10";
                return (
                  <tr
                    class={`border-b border-ink/5 transition-colors hover:bg-[#F8F9FB] ${
                      i === arr.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <td class="px-6 py-4 font-medium text-ink">{p.name}</td>
                    <td class="hidden px-6 py-4 font-mono text-xs text-muted-foreground sm:table-cell">
                      {p.sku}
                    </td>
                    <td class="hidden px-6 py-4 text-muted-foreground md:table-cell">
                      {p.category}
                    </td>
                    <td class="px-6 py-4">
                      <span
                        class={`inline-flex items-center gap-1.5 rounded-lg ${stockBg} px-2.5 py-1 text-xs font-semibold ${stockColor}`}
                      >
                        <span
                          class={`h-1.5 w-1.5 rounded-full ${
                            stockColor.replace("text", "bg")
                          }`}
                        />
                        {p.stockQuantity}
                      </span>
                    </td>
                    <td class="hidden px-6 py-4 lg:table-cell">
                      <span
                        class={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                          p.status === "active"
                            ? "bg-green/10 text-green border-green/15"
                            : "bg-rose-50 text-rose-600 border-rose-200"
                        }`}
                      >
                        {p.status === "active"
                          ? t("common.active")
                          : t("inventory.outOfStock")}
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
        open={editingItem !== null}
        onClose={() => setEditingItem(null)}
        title={t("inventory.updateStock") || "Update Stock"}
        size="sm"
      >
        {editingItem && (
          <>
            <p class="mb-4 text-sm font-medium text-ink">{editingItem.name}</p>
            <div>
              <label class="mb-1 block text-xs font-medium text-muted-foreground">
                {t("product.stockQty")}
              </label>
              <input
                type="number"
                value={stockQty}
                onInput={(e) =>
                  setStockQty(Number((e.target as HTMLInputElement).value))}
                class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
              />
            </div>
            <div class="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                class="inline-flex h-9 items-center rounded-xl border border-ink/10 px-5 text-xs font-semibold text-ink transition hover:bg-sand/60"
              >
                {t("common.cancel")}
              </button>
              <button
                type="button"
                onClick={handleSaveStock}
                class="inline-flex h-9 items-center rounded-xl bg-green px-5 text-xs font-bold text-white transition hover:bg-green/90"
              >
                {t("common.save")}
              </button>
            </div>
          </>
        )}
      </Modal>
    </>
  );
}
