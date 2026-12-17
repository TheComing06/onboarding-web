import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import request from "supertest";
import { createApp } from "../server";
import { notes, users } from "../types";
import { store } from "../store";

describe("Mock tests", () => {
    const app = createApp();

    beforeEach(() => {
        notes.length = 0;
        users.length = 0;
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    it("Time mock", () => {
        const fixedDate = new Date("2026-12-17T10:00:00.000Z");

        vi.useFakeTimers();
        vi.setSystemTime(fixedDate);

        const note = {
            id: 1,
            userId: "1",
            title: "title",
            content: "content",
            createdAt: new Date()
        };
        notes.push(note);

        expect(note.createdAt).toEqual(fixedDate);
        expect(notes[0]?.createdAt).toEqual(fixedDate);
    });

    it("Math.random mock: id заметки предсказуем", async () => {
        const randomSpy = vi.spyOn(Math, "random").mockReturnValue(0.5);

        const agent = request.agent(app);
        await agent.post("/auth/register").send({ email: "test@test.ru", password: "test" });
        await agent.post("/auth/login").send({ email: "test@test.ru", password: "test" });

        const res = await agent
            .post("/notes")
            .send({ title: "title", content: "content" })
            .expect(200);

        expect(res.body).toEqual({ message: "Note successfully created!" });
        expect(randomSpy).toHaveBeenCalled();
        expect(notes[0]?.id).toBe(50);
        expect(notes[0]?.id).toBe(Math.floor(randomSpy.mock.results[0]?.value * 101));
    });

    it("crypto.randomUUID mock: id пользователя предсказуем", async () => {
        const fixedId = "11111111-2222-4333-8444-555555555555";
        vi.spyOn(globalThis.crypto, "randomUUID").mockReturnValue(fixedId);

        const agent = request.agent(app);

        await agent.post("/auth/register").send({ email: "test@test.ru", password: "test" });
        expect(users[0]?.id).toBe(fixedId);

        await agent.post("/auth/login").send({ email: "test@test.ru", password: "test" });

        const res = await agent.get("/auth/me").expect(200);
        expect(res.body.id).toBe(fixedId);
    });

    it("Spy on store.save: сохранение вызывается с нужными аргументами", async () => {
        const saveSpy = vi.spyOn(store, "save");

        const agent = request.agent(app);
        await agent.post("/auth/register").send({ email: "test@test.ru", password: "test" });
        await agent.post("/auth/login").send({ email: "test@test.ru", password: "test" });

        await agent
            .post("/notes")
            .send({ title: "title", content: "content" })
            .expect(200);

        expect(saveSpy).toHaveBeenCalledTimes(1);
        expect(saveSpy).toHaveBeenCalledWith(
            expect.objectContaining({
                title: "title",
                content: "content",
                userId: expect.any(String),
                id: expect.any(Number)
            })
        );
        expect(notes).toHaveLength(1);
    });
});
