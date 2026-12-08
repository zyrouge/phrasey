import { PhraseyCldrJson } from "../json.js";
import { PhraseyCldrLocaleBaseType } from "../localeBase.js";

export type PhraseyCldrLocaleNamesLanguagesType<Code extends string> =
    PhraseyCldrLocaleBaseType<
        Code,
        {
            localeDisplayNames: {
                languages: Record<string, string>;
            };
        }
    >;

export class PhraseyCldrLocaleNamesLanguages {
    static async parse(
        code: string,
    ): Promise<PhraseyCldrLocaleNamesLanguagesType<string>> {
        return PhraseyCldrJson.parse(
            "cldr-localenames-full",
            `main/${code}/languages.json`,
        );
    }
}
