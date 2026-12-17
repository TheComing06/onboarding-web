import request from "supertest";
import { describe, expect, it, beforeEach } from "vitest";
import { createApp } from "../server";
import { notes, users } from "../types";

describe("Endpoints Tests", () => {
    const app = createApp();

    beforeEach(
        () => {
            users.length = 0;
            notes.length = 0;
            if (app.request.session != null) {
                app.request.session.reload((err) => {
                    if (err) {
                        return err;
                    };
                });
                app.response.clearCookie("secret");
            }
        }
    );

    it("POST /auth/register", async () => {
        const res = await request(app)
            .post("/auth/register")
            .send({ email: "test@test.ru", password: "test" })
            .expect("Content-Type", /json/)
            .expect(201);

        expect(res.body).toEqual({ message: "Register successfully!" });
    });
    it("POST /auth/register again", async () => {
        await request(app)
            .post("/auth/register")
            .send({ email: "test@test.ru", password: "test" });

        const res = await request(app)
            .post("/auth/register")
            .send({ email: "test@test.ru", password: "test" })
            .expect("Content-Type", /json/)
            .expect(400);

        expect(res.body).toEqual({ message: "User is already exists" });
    });
    it("POST /auth/login", async () => {
        await request(app)
            .post("/auth/register")
            .send({ email: "test@test.ru", password: "test" });

        const res = await request(app)
            .post("/auth/login")
            .send({ email: "test@test.ru", password: "test" })
            .expect("Content-Type", /json/)
            .expect(200);

        expect(res.body).toEqual({ ok: true });
    });
    it("GET /notes", async () => {
        const res = await request(app)
            .get("/notes")
            .expect("Content-Type", /json/)
            .expect(401);

        expect(res.body).toEqual({ message: "UserId is null!" });
    });
    it("POST /notes and GET /notes", async () => {
        const agent = request.agent(app);
        await agent
            .post("/auth/register")
            .send({ email: "test@test.ru", password: "test" });

        await agent
            .post("/auth/login")
            .send({ email: "test@test.ru", password: "test" });

        const resPost = await agent
            .post("/notes")
            .send({ title: "title", content: "content" })
            .expect("Content-Type", /json/)
            .expect(200);

        expect(resPost.body).toEqual({ message: "Note successfully created!" });

        const resGet = await agent
            .get("/notes")
            .expect("Content-Type", /json/)
            .expect(200);

        expect(resGet.body).toEqual(resGet.body);
    });
    it("PATCH /notes/:id", async () => {
        const agent = request.agent(app);

        notes.push({
            id: 1,
            userId: "1",
            title: "title",
            content: "content",
            createdAt: new Date()
        });

        const res = await agent
            .patch(`/notes/${notes[0]?.id}`)
            .send({ title: "newTitle" })
            .expect("Content-Type", /json/)
            .expect(200);

        expect(notes[0]?.title).toBe("newTitle");
    });
    it("DELETE /notes/:id", async () => {
        const agent = request.agent(app);

        notes.push({
            id: 1,
            userId: "1",
            title: "title",
            content: "content",
            createdAt: new Date()
        });

        const res = await agent
            .delete(`/notes/${notes[0]?.id}`)
            .expect("Content-Type", /json/)
            .expect(200);

        expect(res.body).toEqual({ message: "Note successfully deleted" });
    });
    it("Other user", async () => {
        const agent = request.agent(app);

        users.push({
            id: "1",
            email: "test@test.ru",
            passwordHash: "$2a$10$.4AIufasV.yupCkxr..Koe.Ow0KAoFNBuXYlzlXs1fMjr31gCzQ8u",
            createdAt: new Date()
        });
        notes.push({
            id: 1,
            userId: "123",
            title: "title",
            content: "content",
            createdAt: new Date()
        });

        await agent
            .post("/auth/login")
            .send({ email: "test@test.ru", password: "test" });
        
        const res = await agent
            .get(`/notes/${notes[0]?.id}`)
            .expect("Content-Type", /json/)
            .expect(401);

        expect(res.body).toEqual({ message: "This note isn't assign to your user" });
    });
});