import p from "node:path";
import { PhraseyLogger } from "phrasey";
import { PhraseyServer } from "../dist/index.js";

const start = async () => {
    const exampleDir = p.resolve(import.meta.dirname, "../../../example");
    const exampleConfig = p.join(exampleDir, "config.yaml");

    await PhraseyServer.start({
        builder: {
            config: {
                file: exampleConfig,
                format: p.extname(exampleConfig).substring(1),
            },
        },
        phrasey: {
            cwd: exampleDir,
            log: PhraseyLogger.console(),
        },
    });
};

start();
