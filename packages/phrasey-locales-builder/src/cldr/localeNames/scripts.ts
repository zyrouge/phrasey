import { PhraseyCldrJson } from "../json.js";
import { PhraseyCldrLocaleBaseType } from "../localeBase.js";

export type PhraseyCldrLocaleNamesScriptsType<Code extends string> =
    PhraseyCldrLocaleBaseType<
        Code,
        {
            localeDisplayNames: {
                scripts: Record<string, string>;
            };
        }
    >;

export class PhraseyCldrLocaleNamesScripts {
    static async parse(
        code: string,
    ): Promise<PhraseyCldrLocaleNamesScriptsType<string>> {
        return PhraseyCldrJson.parse(
            "cldr-localenames-modern",
            `main/${code}/scripts.json`,
        );
    }
}
