import { notes, type Note } from "./types";

export const store = {
    save(note: Note): Note {
        notes.push(note);
        return note;
    }
};
