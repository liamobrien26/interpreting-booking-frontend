export type BookingRequest = {
    name: string;
    email: string;
    date: string;
};

export async function createBooking(data: BookingRequest) {
    const response = await fetch('http://localhost:8080/api/bookings', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error('Failed to create booking');
    }
}
