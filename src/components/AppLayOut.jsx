import { Outlet } from "react-router-dom";
import Footer from "./Ui/Footer";
import Header from "./Ui/Header";

export default function AppLayOut(){
    return<>
    <Header />
    <Outlet />
    <Footer/>
    </>
}