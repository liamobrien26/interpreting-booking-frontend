// features/auth/authApi.ts
import type { RegisterRequest, User } from './types';

const BASE_URL = 'http://localhost:8082'; // your Spring Boot backend

export async function isEmailRegistered(email: string): Promise<boolean> {
    const res = await fetch(`${BASE_URL}/isEmailRegistered?email=${encodeURIComponent(email)}`);
    if (!res.ok) throw new Error('Failed to check email');
    return res.json();
}

export async function registerUser(data: RegisterRequest) {
    const res = await fetch(`${BASE_URL}/register/temp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Registration failed');
}

export async function loginByEmail(email: string): Promise<User> {
    const res = await fetch(`${BASE_URL}/login?email=${encodeURIComponent(email)}`);
    if (!res.ok) throw new Error('Login failed');
    const user = await res.json();
    const { password, ...safeUser } = user; // never expose password
    return safeUser;
}
