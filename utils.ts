import { createDefine } from "fresh";
import type { Language } from "./utils/i18n.ts";

export interface State {
  currentPath: string;
  lang: Language;
}

export const define = createDefine<State>();
