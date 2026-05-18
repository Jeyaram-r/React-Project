import Home from "../modules/home";
import {
    Route,
    Routes
  } from "react-router-dom";
import PageNotFound from "../components/PageNotFound";
import Login from "../modules/auth/login"
import ProtectedRoute from "./ProtectedRoute";
export default function AppRoutes(){
    return (
        <Routes>
            
            <Route path="/" element={<Login/>}/>
            <Route path="*" element={<PageNotFound />} />
            <Route path="/page-not-found" element={<PageNotFound />} />
            
                    <Route
                    path="/home"
                    element={
                        <ProtectedRoute>
                        <Home />
                        </ProtectedRoute>
                    }
                    />
        </Routes>
    )
}