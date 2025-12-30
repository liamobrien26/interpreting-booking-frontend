// features/auth/LoginForm.tsx

import { useState } from 'react';
import { loginByEmail } from './authApi';

export default function LoginForm() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setLoading(true);
        setError(null);

        try {
            const user = await loginByEmail(email);
            console.log('Logged in user:', user);
            alert(`Welcome ${user.firstName}`);
        } catch {
            setError('User not found');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Email</label>
                <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <button type="submit" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
            </button>

            {error && <p className="error">{error}</p>}
        </form>
    );
}
