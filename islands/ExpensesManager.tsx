import { useState } from "preact/hooks";
import { Modal } from "./Modal.tsx";
import { t } from "../utils/i18n.ts";
import { Icon, Icons } from "../components/layout/Icons.tsx";
import { expenses as allExpenses } from "../data/expenses.ts";
import { formatBDT } from "../utils/currency.ts";
import type { Expense, ExpenseCategory } from "../types/expense.ts";

const categories: ExpenseCategory[] = [
  "rent",
  "electricity",
  "salary",
  "utilities",
  "transport",
  "others",
];

const defaultForm = {
  description: "",
  amount: 0,
  category: "others" as ExpenseCategory,
  paidBy: "",
  date: new Date().toISOString().slice(0, 10),
  note: "",
};

export default function ExpensesManager() {
  const [items, setItems] = useState<Expense[]>(allExpenses);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Expense | null>(null);
  const [form, setForm] = useState(defaultForm);
  const [deleteTarget, setDeleteTarget] = useState<Expense | null>(null);

  const stats = {
    total: items.reduce((s, e) => s + e.amount, 0),
    count: items.length,
    thisMonth: items
      .filter((e) => e.date.startsWith("2026-06"))
      .reduce((s, e) => s + e.amount, 0),
    today: items
      .filter((e) => e.date === new Date().toISOString().slice(0, 10))
      .reduce((s, e) => s + e.amount, 0),
  };

  function openCreate() {
    setForm(defaultForm);
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(item: Expense) {
    setForm({
      description: item.description,
      amount: item.amount,
      category: item.category,
      paidBy: item.paidBy,
      date: item.date,
      note: item.note,
    });
    setEditing(item);
    setModalOpen(true);
  }

  function handleSave() {
    if (editing) {
      setItems((prev) =>
        prev.map((e) =>
          e.id === editing.id ? { ...e, ...form, createdAt: e.createdAt } : e
        )
      );
    } else {
      const newItem: Expense = {
        id: `e${Date.now()}`,
        ...form,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setItems((prev) => [newItem, ...prev]);
    }
    setModalOpen(false);
    setEditing(null);
  }

  function handleDelete(item: Expense) {
    setItems((prev) => prev.filter((e) => e.id !== item.id));
    setDeleteTarget(null);
  }

  function f(key: keyof typeof form, val: string | number) {
    setForm((prev) => ({ ...prev, [key]: val }));
  }

  const categoryLabels: Record<ExpenseCategory, string> = {
    rent: t("expenses.rent"),
    electricity: t("expenses.electricity"),
    salary: t("expenses.salary"),
    utilities: t("expenses.utilities"),
    transport: t("expenses.transport"),
    others: t("expenses.others"),
  };

  const categoryColors: Record<ExpenseCategory, string> = {
    rent: "bg-blue-50 text-blue-500",
    electricity: "bg-gold/10 text-gold",
    salary: "bg-green/10 text-green",
    utilities: "bg-purple-50 text-purple-500",
    transport: "bg-cyan-50 text-cyan-500",
    others: "bg-ink/5 text-muted-foreground",
  };

  return (
    <>
      <div class="mb-6 flex items-center justify-between">
        <div>
          <h1 class="font-display text-lg font-semibold text-ink lg:text-xl">
            {t("expenses.title")}
          </h1>
          <p class="text-xs text-muted-foreground">{t("common.overview")}</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          class="inline-flex h-9 items-center gap-1.5 rounded-full bg-green px-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-green/90"
        >
          <Icon path={Icons.plus} size={14} /> {t("expenses.addExpense")}
        </button>
      </div>

      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-rose-50 text-rose-600">
            <Icon path={Icons.expenses} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("expenses.totalExpenses")}
          </p>
          <p class="mt-1 font-display text-sm font-semibold text-ink md:text-2xl">
            {formatBDT(stats.total)}
          </p>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold">
            <Icon path={Icons.calendar} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("expenses.monthlyExpenses")}
          </p>
          <p class="mt-1 font-display text-sm font-semibold text-ink md:text-2xl">
            {formatBDT(stats.thisMonth)}
          </p>
        </div>
        <div class="rounded-2xl border border-ink/5 bg-background p-5 shadow-sm">
          <span class="grid h-11 w-11 place-items-center rounded-xl bg-green/10 text-green">
            <Icon path={Icons.dollar} size={20} />
          </span>
          <p class="mt-4 text-xs font-medium text-muted-foreground">
            {t("expenses.todayExpenses")}
          </p>
          <p class="mt-1 font-display text-sm font-semibold text-ink md:text-2xl">
            {formatBDT(stats.today)}
          </p>
        </div>
      </div>

      <div class="mt-8 overflow-hidden rounded-2xl border border-ink/5 bg-background shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs md:text-sm">
            <thead>
              <tr class="border-b border-ink/5 bg-[#F8F9FB] text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <th class="w-12 px-4 py-3.5 font-medium">{t("common.slNo")}</th>
                <th class="px-6 py-3.5 font-medium">
                  {t("expenses.description")}
                </th>
                <th class="hidden px-6 py-3.5 font-medium sm:table-cell">
                  {t("expenses.category")}
                </th>
                <th class="px-6 py-3.5 font-medium">
                  {t("expenses.amount")}
                </th>
                <th class="hidden px-6 py-3.5 font-medium md:table-cell">
                  {t("expenses.date")}
                </th>
                <th class="hidden px-6 py-3.5 font-medium lg:table-cell">
                  {t("expenses.paidBy")}
                </th>
                <th class="px-6 py-3.5 font-medium">{t("common.actions")}</th>
              </tr>
            </thead>
            <tbody>
              {items.map((e, i, arr) => (
                <tr
                  class={`border-b border-ink/5 transition-colors hover:bg-[#F8F9FB] ${
                    i === arr.length - 1 ? "border-b-0" : ""
                  }`}
                >
                  <td class="w-12 px-4 py-4 text-xs text-muted-foreground">
                    {i + 1}
                  </td>
                  <td class="px-6 py-4">
                    <div>
                      <p class="font-medium text-ink">{e.description}</p>
                      {e.note && (
                        <p class="text-xs text-muted-foreground">{e.note}</p>
                      )}
                    </div>
                  </td>
                  <td class="hidden px-6 py-4 sm:table-cell">
                    <span
                      class={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                        categoryColors[e.category]
                      }`}
                    >
                      {categoryLabels[e.category]}
                    </span>
                  </td>
                  <td class="px-6 py-4 font-semibold text-ink">
                    {formatBDT(e.amount)}
                  </td>
                  <td class="hidden px-6 py-4 text-xs text-muted-foreground md:table-cell">
                    {e.date}
                  </td>
                  <td class="hidden px-6 py-4 text-muted-foreground lg:table-cell">
                    {e.paidBy}
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(e)}
                        class="grid h-7 w-7 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-sand/60 hover:text-ink"
                      >
                        <Icon path={Icons.edit} size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(e)}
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
        title={editing ? t("expenses.editExpense") : t("expenses.addExpense")}
        size="md"
      >
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="sm:col-span-2">
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("expenses.description")}
            </label>
            <input
              type="text"
              value={form.description}
              onInput={(e) =>
                f("description", (e.target as HTMLInputElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("expenses.category")}
            </label>
            <select
              value={form.category}
              onChange={(e) =>
                f("category", (e.target as HTMLSelectElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {categoryLabels[c]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("expenses.amount")}
            </label>
            <input
              type="number"
              value={form.amount || ""}
              onInput={(e) =>
                f("amount", Number((e.target as HTMLInputElement).value))}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("expenses.date")}
            </label>
            <input
              type="date"
              value={form.date}
              onInput={(e) => f("date", (e.target as HTMLInputElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("expenses.paidBy")}
            </label>
            <input
              type="text"
              value={form.paidBy}
              onInput={(e) => f("paidBy", (e.target as HTMLInputElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div class="sm:col-span-2">
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("customer.notes")}
            </label>
            <input
              type="text"
              value={form.note}
              onInput={(e) => f("note", (e.target as HTMLInputElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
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
        title={t("common.confirmDelete")}
        size="sm"
      >
        <p class="text-sm text-muted-foreground">
          {t("common.deleteWarning")}
        </p>
        {deleteTarget && (
          <p class="mt-1 text-sm font-medium text-ink">
            {deleteTarget.description}
          </p>
        )}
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
            onClick={() => deleteTarget && handleDelete(deleteTarget)}
            class="inline-flex h-9 items-center rounded-xl bg-rose-600 px-5 text-xs font-bold text-white transition hover:bg-rose-700"
          >
            {t("common.delete")}
          </button>
        </div>
      </Modal>
    </>
  );
}
