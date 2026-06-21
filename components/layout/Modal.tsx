import type { ComponentChildren } from "preact";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  icon?: ComponentChildren;
  size?: "sm" | "md" | "lg" | "xl";
  children: ComponentChildren;
}

const sizeClasses: Record<string, string> = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

export function Modal(
  { open, onClose, title, icon: Icon, size = "md", children }: ModalProps,
) {
  if (!open) return null;

  return (
    <div class="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        class="fixed inset-0 cursor-pointer bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        class={`relative z-10 flex max-h-[90vh] w-full flex-col rounded-2xl border border-ink/10 bg-background shadow-2xl ${
          sizeClasses[size]
        }`}
      >
        <div class="flex items-center justify-between border-b border-ink/10 px-6 py-4">
          <div class="flex items-center gap-3">
            {Icon && (
              <span class="grid h-8 w-8 place-items-center rounded-xl bg-green/10 text-green">
                {Icon}
              </span>
            )}
            <h2 class="font-display text-base font-semibold text-ink">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            class="grid h-8 w-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-sand/60 hover:text-ink"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div class="overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
}
