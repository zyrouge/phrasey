import fs from "fs/promises";
import { createRequire } from "node:module";
import p from "path";

const require = createRequire(import.meta.url);

export type PhraseyCldrModulesType =
    "cldr-core" | "cldr-localenames-full" | "cldr-misc-full";

export class PhraseyCldrJson {
    static cache = new Map<string, unknown>();

    static async parseOptional<T>(
        module: PhraseyCldrModulesType,
        subpath: string,
    ): Promise<T | undefined> {
        try {
            return await this.parse<T>(module, subpath);
        } catch (error) {
            if ((error as NodeJS.ErrnoException).code === "ENOENT") {
                return;
            }
            throw error;
        }
    }

    static async parse<T>(
        module: PhraseyCldrModulesType,
        subpath: string,
    ): Promise<T> {
        // "package.json" to avoid searching entrypoint of the module
        const dir = p.dirname(require.resolve(`${module}/package.json`));
        const path = p.resolve(dir, subpath);
        const cached = PhraseyCldrJson.cache.get(path);
        if (cached) {
            return cached as T;
        }
        const content = await fs.readFile(path, "utf-8");
        const data = JSON.parse(content) as T;
        PhraseyCldrJson.cache.set(path, data);
        return data;
    }
}
