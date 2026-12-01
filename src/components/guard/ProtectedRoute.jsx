import { Navigate, Outlet } from 'react-router-dom';
import { getValidToken } from '@/utils/helper.js';

/**
 * Guard komponen untuk melindungi rute yang memerlukan autentikasi.
 *
 * @component
 * @returns {React.ReactElement} Outlet jika terautentikasi, atau Navigate ke /login.
 */
export default function ProtectedRoute() {
    if (!getValidToken()) {
        if (localStorage.getItem('token')) localStorage.removeItem('token');

        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
