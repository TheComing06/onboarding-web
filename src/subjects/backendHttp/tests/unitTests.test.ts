import { describe, expect, it } from "vitest";

describe("auth test", () => {
    it("validateEmail", () => {
        const email = "test@test.ru";

        function validateEmail(email: unknown) {
            if (email === "" || email == null || email === undefined || !email.toString().endsWith("@test.ru")) {
                return false;
            };
            return true;
        };

        expect(validateEmail(email)).toBeTruthy();
    });
    it("validatePassword", () => {

    });
});