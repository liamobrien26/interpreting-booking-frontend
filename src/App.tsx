// This is a React component.

// A component is just a function that returns UI.


import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BookingPage from '../pages/BookingPage';
import DashboardPage from '../pages/DashboardPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<BookingPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
            </Routes>
        </BrowserRouter>
    );
}



