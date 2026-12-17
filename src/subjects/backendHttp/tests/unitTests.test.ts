import { describe, expect, it } from "vitest";
import bcrypt from "bcrypt";
import type { Note } from "../types";
// import { checkNoteId } from "../notes";

function validatePassword(password: string): { ok: boolean; reason?: string } {
    if (password.length <= 3) return { ok: false, reason: "Password is too short!" };
    if (!/[0-9]/.test(password)) return { ok: false, reason: "Password hasn't a number!" };
    return { ok: true };
};

function validateEmail(email: unknown) {
    if (email === "" || email == null || email === undefined || !email.toString().endsWith("@test.ru")) {
        return false;
    };
    return true;
};

describe("auth test", () => {
    it("validateEmail", () => {
        const email: string = "test@test.ru";

        expect(validateEmail(email)).toBeTruthy();
    });
    it("validatePassword", () => {
        const password: string = "password1";

        expect(validatePassword(password)).toEqual({ ok: true });
    });
    it("hashPassword", async () => {
        const password: string = "password123";
        const hashPassword = await bcrypt.hash(password, 10);
    
        expect(hashPassword).not.toBe(password);
        expect(bcrypt.compare(password, hashPassword)).toBeTruthy();
    });
    it("formatNote", () => {
        const note: Note = {
            id: 1,
            userId: "1",
            title: "title",
            content: "content",
            createdAt: new Date(),
            updatedAt: new Date()
        };

        const newNote = {
            title: note.title,
            content: note.content,
            createdAt: note.createdAt?.setDate(60),
            updatedAt: note.updatedAt?.setDate(30)
        };

        expect(newNote).toEqual({ title: note.title, content: note.content, createdAt: note.createdAt?.setDate(29), updatedAt: note.updatedAt?.setDate(30) });
    });
});

// describe("notes tests", () => {
//     it("checkNoteId test", () => {
//         const id = 123;
        
//         expect(checkNoteId(id)).toBe(true);
//     });
// });