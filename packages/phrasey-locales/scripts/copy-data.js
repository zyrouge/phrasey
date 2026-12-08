import { copyFile } from "node:fs/promises";
import p from "node:path";

const inputFile = p.resolve(import.meta.dirname, `../src/data.json`);
const outputFile = p.resolve(import.meta.dirname, `../dist/data.json`);

const start = async () => {
    await copyFile(inputFile, outputFile);
};

start();
