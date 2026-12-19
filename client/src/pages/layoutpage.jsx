import React from 'react'
import { Outlet } from 'react-router-dom'
import { useappcontext } from '../context/appcontext'
import Loading from '../components/Loading'

export function AuthLayout(){
    const{user,loadinguser} = useappcontext()

    if(loadinguser) return <Loading />
    if(!user) return <Navigate to="/login" replace />

    return <Outlet />
}
export function GuestLayout(){
    const{user,loadinguser} = useappcontext()

    if(loadinguser) return <Loading />
    if(!user) return <Navigate to="/" replace />

    return <Outlet />
}
