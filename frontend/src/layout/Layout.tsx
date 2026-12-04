import { Outlet } from "react-router"
import { Footer } from "./sections/Footer"
import { Navbar } from "./sections/Navbar"
import { Toaster } from "sonner";
export const Layout = () => {
    return(
        <>
            <Navbar />
            <Outlet />
            <Footer/> 
            <Toaster position="bottom-right" richColors />
        </>

    )
}