import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { appendFile, readFile, writeFile } from "fs/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, ".env") });

const inputFiles = process.env.INPUT_FILES;
const outputFile = process.env.OUTPUT_FILE;

function checkEnv(envArg: unknown): boolean {
    if (envArg === "") {
        console.error("Env argument is null.");
        return false;
    };
    return true;
};

function splitFiles(files: string): string[] {
    return files.trim().split(",");
};

export interface FileStats {
    path: string;
    lines: number;
    words: number;
    chars: number;
};

export interface FileError {
    path: string;
    message: string;
};

export class FileAnalyzer {
    async analyzeFile(filePath: string): Promise<FileStats> {
        const content = await readFile(filePath, "utf-8");

        const chars = content.length;
        const lines = content.length === 0 ? 0 : content.split(/\r?\n/).length;
        const trimmed = content.trim();
        const words = trimmed === '' ? 0 : trimmed.split(/\s+/).length;

        //console.info(`Файл ${filePath} проанализирован!`);
        return { path: filePath, lines: lines, words: words, chars: chars };
    };

    async reportFile<T>(filePath: string, fileInfo: T): Promise<void> {
        const jsonString = JSON.stringify(fileInfo, null, 2);
        await appendFile(filePath, `${jsonString}\n`, "utf8");
        //console.info(`Данные записаны в ${filePath}`);
    };

    async main(): Promise<void> {
        try {
            const files: string[] = splitFiles(inputFiles ?? "");
            let stats;

            for (const file of files) {
                if (file === "") continue;
                stats = await this.analyzeFile(__dirname + file);
                await this.reportFile(__dirname + outputFile, stats);
                console.info(`Проанализирован файл ${file} и записан в ${outputFile}`);
            };
        }
        catch(error) {
            if (error instanceof Error) {
                console.error(`${error.message}. Записан в ${outputFile}`);
                this.reportFile(__dirname + outputFile, error.message);
            };
            return;
        };
    };
};

const fileAnalyzer = new FileAnalyzer();

if (process.env.NODE_ENV !== "test") {
    fileAnalyzer.main();
};
