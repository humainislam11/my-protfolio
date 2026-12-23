import { Outlet } from "react-router-dom";
import Navbar from "../pages/Navbar/Navbar";
import Footer from "../pages/Footer/Footer";

const MainLayouts = () => {
    return (
        <div className="max-w-6xl mx-auto">
            <div><Navbar></Navbar></div>
            <div className="min-h-screen"><Outlet></Outlet></div>
            <div><Footer></Footer></div>
            <div></div>
        </div>
    );
};

export default MainLayouts;