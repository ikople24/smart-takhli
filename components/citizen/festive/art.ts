import type { FestiveTheme } from "@/lib/festive/theme";
import * as christmas from "./christmasArt";
import * as newyear from "./newyearArt";

export const festiveArt = { christmas, newyear } satisfies Record<FestiveTheme, unknown>;
