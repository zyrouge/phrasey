import { PhraseyCldrJson } from "../json.js";

export interface PhraseyCldrCoreAvailableLocalesType {
    availableLocales: {
        modern: string[];
        full: string[];
    };
}

interface PhraseyCldrCoreCoverageLevelsType {
    coverageLevels: Record<string, string>;
    effectiveCoverageLevels: Record<string, string>;
}

interface PhraseyCldrCoreParentLocalesType {
    supplemental: {
        parentLocales: {
            parentLocale: Record<string, string>;
        };
    };
}

export class PhraseyCldrCoreAvailableLocales {
    static async parse(): Promise<PhraseyCldrCoreAvailableLocalesType> {
        const core =
            await PhraseyCldrJson.parse<PhraseyCldrCoreAvailableLocalesType>(
                "cldr-core",
                "availableLocales.json",
            );
        const coverage =
            await PhraseyCldrJson.parse<PhraseyCldrCoreCoverageLevelsType>(
                "cldr-core",
                "coverageLevels.json",
            );
        const parents =
            await PhraseyCldrJson.parse<PhraseyCldrCoreParentLocalesType>(
                "cldr-core",
                "supplemental/parentLocales.json",
            );
        const parentLocale = parents.supplemental.parentLocales.parentLocale;
        const isModern = (code: string) => {
            let current: string | undefined = code;
            for (let depth = 0; depth < 8 && current; depth++) {
                if (
                    coverage.effectiveCoverageLevels[current] === "modern" ||
                    coverage.coverageLevels[current] === "modern"
                ) {
                    return true;
                }
                current =
                    parentLocale[current] ??
                    (current.includes("-")
                        ? current.slice(0, current.lastIndexOf("-"))
                        : undefined);
            }
            return false;
        };
        return {
            availableLocales: {
                modern: core.availableLocales.full.filter(isModern),
                full: core.availableLocales.full,
            },
        };
    }
}
