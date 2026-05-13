import Home from "../modules/home";
import {
    Route,
    Routes
  } from "react-router-dom";
import PageNotFound from "../components/PageNotFound";
export default function AppRoutes(){
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<PageNotFound />} />
            <Route path="/page-not-found" element={<PageNotFound />} />
        </Routes>
    )
}