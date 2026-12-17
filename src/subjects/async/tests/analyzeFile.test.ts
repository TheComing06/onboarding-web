import { describe, it, expect, vi, beforeEach } from "vitest";
import { readFile } from "fs/promises";

vi.mock("fs/promises", () => ({
    readFile: vi.fn(),
    writeFile: vi.fn(),
    appendFile: vi.fn()
}));

import { FileAnalyzer } from "../index";

function enoentError(path: string) {
    const error = new Error(`ENOENT: no such file or directory, open '${path}'`) as NodeJS.ErrnoException;
    error.code = "ENOENT";
    error.path = path;
    return error;
}

describe("analyzeFile with mocked fs/promises", () => {
    beforeEach(() => {
        vi.mocked(readFile).mockReset();
    });

    it("ENOENT: пробрасывает ошибку, не читая реальный файл", async () => {
        const missing = "/files/missing.txt";
        vi.mocked(readFile).mockRejectedValueOnce(enoentError(missing));

        const analyzer = new FileAnalyzer();

        await expect(analyzer.analyzeFile(missing)).rejects.toMatchObject({ code: "ENOENT" });

        expect(readFile).toHaveBeenCalledTimes(1);
        expect(readFile).toHaveBeenCalledWith(missing, "utf-8");
    });

    it("ENOENT: main() логирует ошибку и не падает", async () => {
        vi.mocked(readFile).mockRejectedValue(enoentError("/files/missing.txt"));
        const logSpy = vi.spyOn(console, "error").mockImplementation(() => { });

        await new FileAnalyzer().main();

        expect(logSpy).toHaveBeenCalled();
        expect(readFile).toHaveBeenCalled();
    });
});
