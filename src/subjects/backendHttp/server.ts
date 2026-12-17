import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import express, { type Request, type Response } from "express";
import authRouter from "./auth";
import noteRouter from "./notes";
import http, { IncomingMessage, ServerResponse } from "node:http";
import session from "express-session";
import cors from "cors";

class Logger {
    error(message: string, status: number) {
        console.error(`Error ${status}: ${message}`);
    };
    info(message: string, status: number) {
        console.info(`Info ${status}: ${message}`);
    };
};

export const logger = new Logger();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, ".env") });

const hostname: string | undefined = "127.0.0.1"; // Нужен только при запуске сервера через http
const port: number = parseInt(process.env.PORT ?? "");

// Запуск через http
// const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
//     res.statusCode = 200;
//     res.setHeader("Content-Type", "text/plain; charset=utf-8");
//     res.end("Hello from TypeScript Server!\n");
// });

// server.listen(port, hostname, () => {
//     console.log(`Server running at http://${hostname}:${port}/`);
// });

declare module "express-session" {
    interface SessionData {
        userId?: string;
    }
};

export function createApp() {
    const app = express();
    app.use(express.json());
    app.use(session({
        secret: crypto.randomUUID(),
        resave: false,
        saveUninitialized: false,
        cookie: { httpOnly: true, secure: false },
    }));
    app.use(cors({
        origin: process.env.CORS_ORIGIN,
        credentials: true,
    }));

    app.get("/", (req: Request, res: Response) => {
        res.send("Hello from Express + TypeScript");
    });

    app.use(authRouter);
    app.use(noteRouter);

    return app;
};

const app = createApp();

app.listen(port, () => {
    console.log(`Express server running at http://localhost:${port}`);
});
