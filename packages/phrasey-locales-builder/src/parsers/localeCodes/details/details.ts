import { PhraseyLocaleCodeDetailsType } from "../../../locale.js";
import { PhraseyRawLocaleCodeType } from "../codes.js";
import { PhraseyLocaleCodesExtendedLanguage } from "./language.js";
import { PhraseyLocaleCodesExtendedScriptCode } from "./script.js";
import { PhraseyLocaleCodesExtendedTerritory } from "./territory.js";

export class PhraseyLocaleCodesDetails {
    static async parse(
        locale: PhraseyRawLocaleCodeType,
        displayLocaleCode: string,
    ): Promise<PhraseyLocaleCodeDetailsType> {
        const language = await PhraseyLocaleCodesExtendedLanguage.parse(
            locale,
            displayLocaleCode,
        );
        const territory = await PhraseyLocaleCodesExtendedTerritory.parse(
            locale,
            displayLocaleCode,
        );
        const script = await PhraseyLocaleCodesExtendedScriptCode.parse(
            locale,
            displayLocaleCode,
        );
        return { language, territory, script };
    }
}
