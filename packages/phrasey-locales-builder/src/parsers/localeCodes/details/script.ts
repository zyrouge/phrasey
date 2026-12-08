import { PhraseyCldrLocaleNamesScripts } from "../../../cldr/index.js";
import { PhraseyLocaleCodeDetailsCodeType } from "../../../locale.js";
import { PhraseyRawLocaleCodeType } from "../codes.js";

export class PhraseyLocaleCodesExtendedScriptCode {
    static async parse(
        { code, script }: PhraseyRawLocaleCodeType,
        displayLocaleCode: string,
    ): Promise<PhraseyLocaleCodeDetailsCodeType | undefined> {
        if (!script) return;
        const display = await this.parseDisplay(displayLocaleCode, script);
        const native = await this.parseDisplay(code, script);
        return {
            display,
            native,
            code: script,
        };
    }

    static async parseDisplay(code: string, script: string): Promise<string> {
        const data = await PhraseyCldrLocaleNamesScripts.parse(code);
        return data?.main[code]?.localeDisplayNames.scripts[script] ?? script;
    }
}
