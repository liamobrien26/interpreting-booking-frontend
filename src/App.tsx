// This is a React component.

// A component is just a function that returns UI.


import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BookingPage from '../pages/BookingPage';
import DashboardPage from '../pages/DashboardPage';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<BookingPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
            </Routes>
        </BrowserRouter>
    );
}



