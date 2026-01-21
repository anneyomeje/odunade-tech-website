import { LEVELS } from "../data/levels";
import type { User } from "../contexts/UserContext";

export type LevelState = {
  level: number;
  name: string;
  state: "completed" | "current" | "next" | "locked";
  definition: typeof LEVELS[number];
};

export const getLevelStates = (user: User): LevelState[] => {
  return LEVELS.map((lvl) => {
    let state: LevelState["state"] = "locked";

    if (user.level! > lvl.level) state = "completed";
    else if (user.level === lvl.level) state = "current";
    else if (user.level! + 1 === lvl.level) state = "next";

    return {
      level: lvl.level,
      name: lvl.name,
      state,
      definition: lvl
    };
  });
};
