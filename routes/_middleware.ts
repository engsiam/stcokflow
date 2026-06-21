import { define } from "../utils.ts";
import type { Language } from "../utils/i18n.ts";

const STORAGE_KEY = "stockflow-lang";

export const handler = define.middleware((ctx) => {
  const cookie = ctx.req.headers.get("cookie") || "";
  const match = cookie.match(new RegExp(`${STORAGE_KEY}=(bn|en)`));
  if (match) {
    ctx.state.lang = match[1] as Language;
  } else {
    ctx.state.lang = "bn";
  }
  return ctx.next();
});
