import { PhraseyLocaleBuilder } from "@zyrouge/phrasey-locales-builder";
import { writeFile } from "node:fs/promises";
import p from "node:path";

const outputFile = p.resolve(import.meta.dirname, `../src/data.json`);

const start = async () => {
    const localeCodes = await PhraseyLocaleBuilder.build({
        displayLocaleCode: "en",
    });
    await writeFile(outputFile, `${JSON.stringify(localeCodes, null, 4)}\n`);
};

start();
