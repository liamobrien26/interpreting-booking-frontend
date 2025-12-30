import { useState } from 'react';
import { registerUser, isEmailRegistered } from './authApi';
import type { RegisterRequest } from './types';

export default function RegisterForm() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const exists = await isEmailRegistered(email);
            if (exists) {
                setError('Email already registered');
                setLoading(false);
                return;
            }

            const data: RegisterRequest = { firstName, lastName, email, password };
            await registerUser(data);
            alert('Registration successful!');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input placeholder="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} required />
            <input placeholder="Last Name" value={lastName} onChange={e => setLastName(e.target.value)} required />
            <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
            <button type="submit" disabled={loading}>{loading ? 'Registering...' : 'Register'}</button>
            {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
    );
}
