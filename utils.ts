import { createDefine } from "fresh";

export interface State {
  currentPath: string;
}

export const define = createDefine<State>();
