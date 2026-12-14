export interface User {
    id: string;
    email: string;
    passwordHash: string;
    createdAt: Date;
};

export interface Note {
    id: number;
    userId: string;
    title: string;
    content: string;
    createdAt?: Date;
    updatedAt?: Date;
};

export interface PatchNoteBody {
    title?: string;
    content?: string;
};

export const users: User[] = [];
export const notes: Note[] = [];