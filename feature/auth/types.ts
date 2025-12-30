// features/auth/types.ts

export type RegisterRequest = {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
};

export type User = {
    userId: string;
    firstName: string;
    lastName: string;
    email: string;
    role: string;
};
