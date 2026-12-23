import { PhraseyCldrJson } from "../json.js";

export interface PhraseyCldrCoreAvailableLocalesType {
    availableLocales: {
        modern: string[];
        full: string[];
    };
}

interface PhraseyCldrCoreCoverageLevelsType {
    effectiveCoverageLevels: Record<string, string>;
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
        // effectiveCoverageLevels["und"] is "modern", so never inherit
        // coverage through parent locales. Retain legacy modern codes that
        // CLDR still classifies below modern.
        const legacyModernLocales = new Set(["nb", "nb-SJ"]);
        const isModern = (code: string) =>
            coverage.effectiveCoverageLevels[code] === "modern" ||
            legacyModernLocales.has(code);
        return {
            availableLocales: {
                modern: core.availableLocales.full.filter(isModern),
                full: core.availableLocales.full,
            },
        };
    }
}
