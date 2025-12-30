import { useState } from 'react';
export default function BookingForm() {
    // State = data that changes over time
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [date, setDate] = useState('');

    // Runs when the form is submitted
    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault(); // prevent page reload

        // For now, just log the booking
        console.log({
            name,
            email,
            date,
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Name</label>
                <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Email</label>
                <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>Date</label>
                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
            </div>

        </form>

    );
}
