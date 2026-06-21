import { useState } from "preact/hooks";
import { Modal } from "./Modal.tsx";
import { t } from "../utils/i18n.ts";
import { Icon, Icons } from "../components/layout/Icons.tsx";
import { formatBDT } from "../utils/currency.ts";
import { suppliers as initialSuppliers } from "../data/suppliers.ts";
import type { Supplier } from "../types/supplier.ts";

const emptyForm = {
  name: "",
  contactPerson: "",
  phone: "",
  email: "",
  address: "",
  outstandingPayment: 0,
  status: "active" as "active" | "inactive",
};

export default function SuppliersManager() {
  const [items, setItems] = useState<Supplier[]>(initialSuppliers);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Supplier | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState<Supplier | null>(null);

  function openCreate() {
    setForm(emptyForm);
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(item: Supplier) {
    setForm({
      name: item.name,
      contactPerson: item.contactPerson,
      phone: item.phone,
      email: item.email,
      address: item.address,
      outstandingPayment: item.outstandingPayment,
      status: item.status,
    });
    setEditing(item);
    setModalOpen(true);
  }

  function handleSave() {
    if (editing) {
      setItems((prev) =>
        prev.map((s) => s.id === editing.id ? { ...s, ...form } : s)
      );
    } else {
      setItems((
        prev,
      ) => [{
        id: "s" + Date.now(),
        ...form,
        createdAt: new Date().toISOString().slice(0, 10),
      }, ...prev]);
    }
    setModalOpen(false);
    setEditing(null);
  }

  function confirmDelete() {
    if (deleteTarget) {
      setItems((prev) => prev.filter((s) => s.id !== deleteTarget.id));
      setDeleteTarget(null);
    }
  }

  function f(key: keyof typeof form, val: string | number) {
    setForm((p) => ({ ...p, [key]: val }));
  }

  return (
    <>
      <div class="mb-6 flex items-center justify-between">
        <div>
          <h1 class="font-display text-lg font-semibold text-ink lg:text-xl">
            {t("supplier.title")}
          </h1>
          <p class="text-xs text-muted-foreground">{t("common.overview")}</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          class="inline-flex h-9 items-center gap-1.5 rounded-full bg-green px-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-green/90"
        >
          <Icon path={Icons.plus} size={14} /> {t("supplier.addSupplier")}
        </button>
      </div>

      <div class="overflow-hidden rounded-2xl border border-ink/5 bg-background shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs md:text-sm">
            <thead>
              <tr class="border-b border-ink/5 bg-[#F8F9FB] text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <th class="w-12 px-4 py-3.5 font-medium">{t("common.slNo")}</th>
                <th class="px-6 py-3.5 font-medium">{t("supplier.title")}</th>
                <th class="hidden px-6 py-3.5 font-medium sm:table-cell">
                  {t("supplier.contact")}
                </th>
                <th class="px-6 py-3.5 font-medium">{t("common.status")}</th>
                <th class="hidden px-6 py-3.5 font-medium md:table-cell">
                  {t("supplier.outstanding")}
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
                  <td class="px-6 py-4 font-medium text-ink">{s.name}</td>
                  <td class="hidden px-6 py-4 sm:table-cell">
                    <div class="text-xs text-muted-foreground">
                      <p>{s.contactPerson}</p>
                      <p>{s.phone}</p>
                    </div>
                  </td>
                  <td class="px-6 py-4">
                    <span
                      class={`inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                        s.status === "active"
                          ? "bg-green/10 text-green border-green/15"
                          : "bg-ink/5 text-muted-foreground border-ink/10"
                      }`}
                    >
                      {s.status === "active"
                        ? t("common.active")
                        : t("common.inactive")}
                    </span>
                  </td>
                  <td class="hidden px-6 py-4 font-medium text-ink md:table-cell">
                    {s.outstandingPayment > 0
                      ? (
                        <span class="text-rose-600">
                          {formatBDT(s.outstandingPayment)}
                        </span>
                      )
                      : <span class="text-green">{formatBDT(0)}</span>}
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
                        onClick={() => setDeleteTarget(s)}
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
        title={editing ? t("supplier.editSupplier") : t("supplier.addSupplier")}
        size="lg"
      >
        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("supplier.title")}
            </label>
            <input
              type="text"
              value={form.name}
              onInput={(e) => f("name", (e.target as HTMLInputElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("supplier.contact")}
            </label>
            <input
              type="text"
              value={form.contactPerson}
              onInput={(e) =>
                f("contactPerson", (e.target as HTMLInputElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("common.phone")}
            </label>
            <input
              type="text"
              value={form.phone}
              onInput={(e) => f("phone", (e.target as HTMLInputElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("common.email")}
            </label>
            <input
              type="text"
              value={form.email}
              onInput={(e) => f("email", (e.target as HTMLInputElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div class="sm:col-span-2">
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("common.address")}
            </label>
            <input
              type="text"
              value={form.address}
              onInput={(e) =>
                f("address", (e.target as HTMLInputElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            />
          </div>
          <div>
            <label class="mb-1 block text-xs font-medium text-muted-foreground">
              {t("supplier.outstanding")}
            </label>
            <input
              type="number"
              value={form.outstandingPayment || ""}
              onInput={(e) =>
                f(
                  "outstandingPayment",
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
                f("status", (e.target as HTMLSelectElement).value)}
              class="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm text-ink outline-none focus:border-green focus:ring-2 focus:ring-green/20"
            >
              <option value="active">{t("common.active")}</option>
              <option value="inactive">{t("common.inactive")}</option>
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
            Delete
          </button>
        </div>
      </Modal>
    </>
  );
}
