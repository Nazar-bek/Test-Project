import { AuthContext } from '@/context/AuthContext'
import React, { useContext } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

const ProtectedRoute = () => {
    const location = useLocation()
    const {isAuthenticated, loading} = useContext(AuthContext)

    if(loading){
        return <div>Loading...</div>
    }

    if(!isAuthenticated){
        return <Navigate to={"/register"} state={{from: location}} replace/>
    }
  return <Outlet/>
}

export default ProtectedRoute;