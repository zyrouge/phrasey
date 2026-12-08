import { PhraseyCldrLocaleNamesTerritories } from "../../../cldr/index.js";
import { PhraseyLocaleCodeDetailsCodeType } from "../../../locale.js";
import { PhraseyRawLocaleCodeType } from "../codes.js";

export class PhraseyLocaleCodesExtendedTerritory {
    static async parse(
        { code, territory }: PhraseyRawLocaleCodeType,
        displayLocaleCode: string,
    ): Promise<PhraseyLocaleCodeDetailsCodeType | undefined> {
        if (!territory) return;
        const display = await this.parseDisplay(displayLocaleCode, territory);
        const native = await this.parseDisplay(code, territory);
        return {
            display,
            native,
            code: territory,
        };
    }

    static async parseDisplay(
        code: string,
        territory: string,
    ): Promise<string> {
        const data = await PhraseyCldrLocaleNamesTerritories.parse(code);
        return (
            data.main[code]!.localeDisplayNames.territories[territory] ??
            territory
        );
    }
}
