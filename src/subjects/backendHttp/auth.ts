import { Router, type Request, type Response } from "express";
import { logger } from "./server";
import { users, type User } from "./types";
import bcrypt from "bcrypt";

const router = Router();

router.post("/auth/register", async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (users.find((u) => u.email === email)) {
            throw new Error("User is already exists");
        };

        const passwordHash = await bcrypt.hash(password, 10);
        const newUser: User = {
            id: crypto.randomUUID(),
            email: email,
            passwordHash: passwordHash,
            createdAt: new Date(),
        };
        users.push(newUser);

        res.status(201).json({ message: "Register successfully!" });
    } 
    catch(error) {
        if (error instanceof Error) {
            logger.error(error.message, 400);
            res.status(400).send({ message: error.message });
        }
        else {
            res.status(500).send({ message: "Unexpected error" });
        }
    };
});

router.post("/auth/login", async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        const user = users.find((u) => u.email === email);

        if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
            throw new Error("Invalid email or password");
        };

        const token = crypto.randomUUID();
        res.cookie("auth-token", token, {
            httpOnly: true,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/",
            secure: process.env.NODE_ENV === "production"
        });
        req.session.userId = user.id;
        
        res.status(200).json({ ok: true });
    } 
    catch(error) {
        if (error instanceof Error) {
            logger.error(error.message, 401);
            return res.status(401).send({ message: error.message });
        }
        else {
            res.status(500).send({ message: "Unexpected error" });
        }
    };
});

router.post("/auth/logout", (req: Request, res: Response) => {
    try {
        req.session.destroy((err) => {
            if (err) {
                return res.status(500).json("Error while session destroy!");
            };

            res.clearCookie("auth-token", {
                path: "/",
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
            });

            res.status(200).json({ message: "Logout successfully"})
        });
    } 
    catch(error) {
        if (error instanceof Error) {
            logger.error(error.message, 401);
            res.status(401).send({ message: error.message });
        }
        else {
            res.status(500).send({ message: "Unexpected error" });
        }
    };
});

router.get("/auth/me", (req: Request, res: Response) => {
    try {
        const user = users.find((u) => u.id === req.session.userId);
        if (!user) return res.status(401).json({ message: "Unauthorized" });
        res.json({ id: user.id, email: user.email, createdAt: user.createdAt });
    } 
    catch(error) {
        if (error instanceof Error) {
            logger.error(error.message, 401);
            res.status(401).send({ message: error.message });
        }
        else {
            res.status(500).send({ message: "Unexpected error" });
        }
    };
});

export default router;