
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useappcontext } from '../context/AppContext';
import Loading from '../components/Loading';

export function AuthLayout() {
    const { user, loadingUser } = useappcontext();

    if (loadingUser) return <Loading />;

    if (!user) return <Navigate to="/login" replace />;

    return <Outlet />;
}

export function GuestLayout() {
    const { user, loadingUser } = useappcontext();

    if (loadingUser) return <Loading />;

    if (user) return <Navigate to="/" replace />;

    return <Outlet />;
}
