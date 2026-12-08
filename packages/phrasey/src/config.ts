import { PhraseyContentFormats } from "./contentFormats.js";
import { PhraseyResult } from "./result.js";
import { PhraseyTransformer } from "./transformer.js";
import { PhraseyZConfig, PhraseyZConfigType } from "./z/index.js";

export interface PhraseyConfigJson {
    z: PhraseyZConfigType;
}

export class PhraseyConfig {
    constructor(public z: PhraseyZConfigType) {}

    json(): PhraseyConfigJson {
        return this;
    }

    static async create(
        path: string,
        format: string,
    ): Promise<PhraseyResult<PhraseyConfig, Error>> {
        const z = await PhraseyTransformer.transform(
            path,
            PhraseyContentFormats.resolve(format),
            PhraseyZConfig,
        );
        if (!z.success) return z;
        const config = new PhraseyConfig(z.data);
        return { success: true, data: config };
    }
}
