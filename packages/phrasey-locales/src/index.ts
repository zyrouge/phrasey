import { PhraseyLocaleType } from "@zyrouge/phrasey-locales-shared";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

export const PhraseyDefaultLocales: PhraseyLocaleType[] = require("./data.json");

export * from "@zyrouge/phrasey-locales-shared";
