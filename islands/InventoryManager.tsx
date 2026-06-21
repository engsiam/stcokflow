import { useCallback, useState } from "preact/hooks";
import { Modal } from "./Modal.tsx";
import { t } from "../utils/i18n.ts";
import { Icon, Icons } from "../components/layout/Icons.tsx";
import { products as allProducts } from "../data/products.ts";
import { formatBDT } from "../utils/currency.ts";
import type { Product } from "../types/product.ts";

type StockFilter = "all" | "in_stock" | "low_stock" | "out_of_stock";

export default function InventoryManager() {
  const [products, setProducts] = useState<Product[]>(allProducts);
  const [editingItem, setEditingItem] = useState<Product | null>(null);
  const [stockQty, setStockQty] = useState(0);
  const [filter, setFilter] = useState<StockFilter>("all");
  const [threshold, setThreshold] = useState(10);
  const [changedIds, setChangedIds] = useState<Set<string>>(new Set());
  const [alertDismissed, setAlertDismissed] = useState(false);

  const lowStock = products.filter((p) =>
    p.stockQuantity > 0 && p.stockQuantity <= threshold
  );
  const outOfStock = products.filter((p) => p.stockQuantity === 0);

  const stats = {
    total: products.length,
    inStock: products.filter((p) => p.stockQuantity > threshold).length,
    lowStock: lowStock.length,
    outOfStock: outOfStock.length,
    totalValue: products.reduce(
      (s, p) => s + p.costPrice * p.stockQuantity,
      0,
    ),
  };

  const filtered = products.filter((p) => {
    if (filter === "in_stock") return p.stockQuantity > threshold;
    if (filter === "low_stock") {
      return p.stockQuantity > 0 && p.stockQuantity <= threshold;
    }
    if (filter === "out_of_stock") return p.stockQuantity === 0;
    return true;
  });

  const filters: { value: StockFilter; label: string }[] = [
    { value: "all", label: t("inventory.allItems") },
    { value: "in_stock", label: t("common.inStock") },
    { value: "low_stock", label: t("inventory.lowStock") },
    { value: "out_of_stock", label: t("inventory.outOfStock") },
  ];

  function flashChanged(id: string) {
    setChangedIds((prev) => new Set(prev).add(id));
    setTimeout(() => {
      setChangedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 800);
  }

  function openEdit(item: Product) {
    setEditingItem(item);
    setStockQty(item.stockQuantity);
  }

  const adjustStock = useCallback((item: Product, delta: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === item.id
          ? {
            ...p,
            stockQuantity: Math.max(0, p.stockQuantity + delta),
            updatedAt: new Date().toISOString().slice(0, 10),
          }
          : p
      )
    );
    flashChanged(item.id);
  }, []);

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
      flashChanged(editingItem.id);
      setEditingItem(null);
    }
  }

  function getStockInfo(qty: number) {
    if (qty === 0) {
      return {
        color: "text-rose-600",
        bg: "bg-rose-50",
        label: t("inventory.outOfStock"),
      } as const;
    }
    if (qty < threshold) {
      return {
        color: "text-gold",
        bg: "bg-gold/10",
        label: t("common.lowStock"),
      } as const;
    }
    return {
      color: "text-green",
      bg: "bg-green/10",
      label: t("common.inStock"),
    } as const;
  }

  const alertItems = [...lowStock, ...outOfStock];

  return (
    <>
      <div class="mb-6 flex items-center justify-between">
        <div>
          <h1 class="font-display text-lg font-semibold text-ink lg:text-xl">
            {t("inventory.title")}
          </h1>
          <p class="text-xs text-muted-foreground">{t("inventory.subtitle")}</p>
        </div>
        <div class="flex items-center gap-3">
          <label class="text-xs font-medium text-muted-foreground">
            {t("inventory.lowStock")} &le;
          </label>
          <input
            type="number"
            value={threshold}
            onInput={(e) =>
              setThreshold(
                Math.max(1, Number((e.target as HTMLInputElement).value)),
              )}
            class="h-8 w-16 rounded-lg border border-ink/10 px-2 text-xs text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
          />
        </div>
      </div>

      {!alertDismissed && alertItems.length > 0 && (
        <div class="mb-6 rounded-2xl border border-gold/20 bg-gold/5 p-4 shadow-sm">
          <div class="flex items-start justify-between">
            <div class="flex items-center gap-2.5">
              <span class="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gold/10 text-gold">
                <Icon path={Icons.alertTriangle} size={18} />
              </span>
              <div>
                <h3 class="text-sm font-semibold text-ink">
                  {t("dashboard.lowStockAlert")}
                </h3>
                <p class="text-xs text-muted-foreground">
                  {lowStock.length} {t("inventory.lowStock").toLowerCase()},
                  {" "}
                  {outOfStock.length} {t("inventory.outOfStock").toLowerCase()}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAlertDismissed(true)}
              class="grid h-7 w-7 place-items-center rounded-lg text-muted-foreground transition hover:bg-sand/60 hover:text-ink"
            >
              <Icon path={Icons.x} size={14} />
            </button>
          </div>
          <div class="mt-3 flex flex-wrap gap-2">
            {alertItems.slice(0, 8).map((item) => {
              const isOut = item.stockQuantity === 0;
              const c = isOut ? "text-rose-600" : "text-gold";
              const b = isOut ? "bg-rose-50" : "bg-gold/10";
              return (
                <span
                  key={item.id}
                  class={`inline-flex items-center gap-1.5 rounded-lg ${b} ${c} px-2.5 py-1 text-xs font-semibold`}
                >
                  <span class="max-w-[120px] truncate">{item.name}</span>
                  <span class="opacity-60">({item.stockQuantity})</span>
                </span>
              );
            })}
            {alertItems.length > 8 && (
              <span class="inline-flex items-center rounded-lg bg-ink/5 px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                +{alertItems.length - 8} more
              </span>
            )}
          </div>
        </div>
      )}

      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-500">
            <Icon path={Icons.package} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("dashboard.totalProducts")}
          </p>
          <p class="mt-1 font-display text-sm font-semibold text-ink md:text-2xl">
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
          <p class="mt-1 font-display text-sm font-semibold text-ink md:text-2xl">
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
          <p class="mt-1 font-display text-sm font-semibold text-ink md:text-2xl">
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
          <p class="mt-1 font-display text-sm font-semibold text-ink md:text-2xl">
            {stats.outOfStock}
          </p>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-purple-50 text-purple-500">
            <Icon path={Icons.dollar} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("common.stockValue")}
          </p>
          <p class="mt-1 font-display text-sm font-semibold text-ink md:text-2xl">
            {formatBDT(stats.totalValue)}
          </p>
        </div>
      </div>

      <div class="mt-6 flex items-center gap-2">
        {filters.map((f) => (
          <button
            type="button"
            key={f.value}
            onClick={() => setFilter(f.value)}
            class={`inline-flex h-8 items-center rounded-xl px-3.5 text-xs font-semibold transition ${
              filter === f.value
                ? "bg-green text-white"
                : "border border-ink/10 text-muted-foreground hover:bg-sand/60 hover:text-ink"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div class="mt-4 overflow-hidden rounded-2xl border border-ink/5 bg-background shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs md:text-sm">
            <thead>
              <tr class="border-b border-ink/5 bg-[#F8F9FB] text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <th class="w-12 px-4 py-3.5 font-medium">{t("common.slNo")}</th>
                <th class="px-6 py-3.5 font-medium">{t("product.name")}</th>
                <th class="hidden px-6 py-3.5 font-medium sm:table-cell">
                  {t("product.sku")}
                </th>
                <th class="hidden px-6 py-3.5 font-medium md:table-cell">
                  {t("product.category")}
                </th>
                <th class="px-6 py-3.5 font-medium">{t("product.stockQty")}</th>
                <th class="hidden px-6 py-3.5 font-medium lg:table-cell">
                  {t("inventory.stockStatus")}
                </th>
                <th class="hidden px-6 py-3.5 font-medium md:table-cell">
                  {t("common.stockValue")}
                </th>
                <th class="px-6 py-3.5 font-medium">{t("common.actions")}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i, arr) => {
                const info = getStockInfo(p.stockQuantity);
                const isChanged = changedIds.has(p.id);
                return (
                  <tr
                    class={`border-b border-ink/5 transition-colors hover:bg-[#F8F9FB] ${
                      i === arr.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <td class="w-12 px-4 py-4 text-xs text-muted-foreground">
                      {i + 1}
                    </td>
                    <td class="px-6 py-4 font-medium text-ink">{p.name}</td>
                    <td class="hidden px-6 py-4 font-mono text-xs text-muted-foreground sm:table-cell">
                      {p.sku}
                    </td>
                    <td class="hidden px-6 py-4 text-muted-foreground md:table-cell">
                      {p.category}
                    </td>
                    <td class="px-6 py-4">
                      <div class="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => adjustStock(p, -1)}
                          disabled={p.stockQuantity === 0}
                          class="grid h-7 w-7 place-items-center rounded-lg border border-ink/10 text-muted-foreground transition hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <Icon path={Icons.minus} size={14} />
                        </button>
                        <span
                          class={`inline-flex min-w-[3rem] items-center justify-center rounded-lg ${info.bg} px-2.5 py-1 text-xs font-semibold ${info.color} transition-all duration-300 ${
                            isChanged ? "scale-125 ring-2 ring-green/40" : ""
                          }`}
                        >
                          {p.stockQuantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => adjustStock(p, 1)}
                          class="grid h-7 w-7 place-items-center rounded-lg border border-ink/10 text-muted-foreground transition hover:bg-green/10 hover:text-green"
                        >
                          <Icon path={Icons.plus} size={14} />
                        </button>
                      </div>
                    </td>
                    <td class="hidden px-6 py-4 lg:table-cell">
                      <span
                        class={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${info.bg} ${info.color} border-current/20`}
                      >
                        {info.label}
                      </span>
                    </td>
                    <td class="hidden px-6 py-4 font-medium text-ink md:table-cell">
                      {formatBDT(p.costPrice * p.stockQuantity)}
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
