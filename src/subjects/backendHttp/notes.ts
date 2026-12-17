import { Router, type Request, type Response } from "express";
import { logger } from "./server";
import { notes, type Note, type PatchNoteBody } from "./types";
import { store } from "./store";

function checkNoteId(id: unknown): boolean {
    const n = Number(id);
    return Number.isInteger(n) && n >= 0 && n <= 100;
};

const router = Router();

router.get("/notes", (req: Request, res: Response) => {
    try {
        if(req.session.userId == null) throw new Error("UserId is null!");
        res.status(200).json({ message: notes });
    } 
    catch(error) {
        if (error instanceof Error) {
            logger.error(error.message, 401);
            return res.status(401).json({ message: error.message });
        }
        else {
            res.status(500).send({ message: "Unexpected error" });
        }
    };
});

router.post("/notes", (req: Request, res: Response) => {
    try {
        const { title, content } = req.body;

        const newNote: Note = {
            id: Math.floor(Math.random() * 101),
            userId: req.session.userId ?? "",
            title: title,
            content: content,
            createdAt: new Date(),
        };
        store.save(newNote);

        res.status(200).json({ message: "Note successfully created!" });
    } 
    catch(error) {
        if (error instanceof Error) {
            logger.error(error.message, 400);
            return res.status(400).json({ message: error.message });
        }
        else {
            res.status(500).send({ message: "Unexpected error" });
        }
    };
});

router.get("/notes/:id", (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        if (!checkNoteId(id)) {
            throw new Error("Invalid id!");
        };

        const note = notes.find((n) => n.id === id);

        if (note?.userId !== req.session.userId) throw new Error("This note isn't assign to your user");

        res.status(200).json({ message: note });
    } 
    catch(error) {
        if (error instanceof Error) {
            logger.error(error.message, 401);
            return res.status(401).json({ message: error.message });
        }
        else {
            res.status(500).send({ message: "Unexpected error" });
        }
    };
});

router.put("/notes/:id", (req: Request, res: Response) => {
    try {
        const { newTitle, newContent } = req.body;
        const id = Number(req.params.id);
        if (!checkNoteId(id)) {
            throw new Error("Invalid id!");
        };

        const selectNote = notes.find((n) => n.id === id);
        if (!selectNote) {
            throw new Error("Note not found!");
        };

        selectNote.title = newTitle;
        selectNote.content = newContent;
        selectNote.updatedAt = new Date();
        const currentNoteIndex = notes.findIndex((n) => n.id === id);
        notes[currentNoteIndex] = selectNote;

        res.status(200).json({ message: "Note successfully updated!" });
    } 
    catch(error) {
        if (error instanceof Error) {
            logger.error(error.message, 400);
            return res.status(400).json({ message: error.message });
        }
        else {
            res.status(500).send({ message: "Unexpected error" });
        }
    };
});

router.patch("/notes/:id", (req: Request, res: Response) => {
    try {
        const { title, content } = req.body as PatchNoteBody;
        const id = Number(req.params.id);
        if(!checkNoteId(id)) throw new Error("Invalid id!");

        const selectNote = notes.find((n) => n.id === id);
        if (!selectNote) throw new Error("Note not found!");

        if (title !== undefined) selectNote.title = title;
        if (content !== undefined) selectNote.content = content;
        selectNote.updatedAt = new Date();

        res.status(200).json({ message: "Note successfully updated!" });
    } 
    catch(error) {
        if (error instanceof Error) {
            logger.error(error.message, 400);
            return res.status(400).json({ message: error.message });
        }
        else {
            res.status(500).send({ message: "Unexpected error" });
        }
    };
});

router.delete("/notes/:id", (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        if (!checkNoteId(id)) throw new Error("Invalid id!");

        const index = notes.findIndex((n) => n.id === id);
        if (index === -1) return res.status(404).json({ message: "Note not found!" });
        notes.splice(index, 1);
        
        res.status(200).json({ message: "Note successfully deleted" });
    } 
    catch(error) {
        if (error instanceof Error) {
            logger.error(error.message, 400);
            return res.status(400).json({ message: error.message });
        }
        else {
            res.status(500).send({ message: "Unexpected error" });
        }
    };
});

export default router;