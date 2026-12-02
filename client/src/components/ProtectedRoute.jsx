import { Navigate,Outlet,useLocation } from "react-router";
import { UseAuth } from "../context/useAuth.js";

export default function ProtectedRoute(){
    const {user,loading} = UseAuth()
    const location = useLocation()

    if(loading) return <p>Loading...</p>

    if(!user){
        return <Navigate to="/login" replace state={{from:location}}/>
    }

    return <Outlet/>

}