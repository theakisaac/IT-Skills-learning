import { useState } from "react";
import Button from "../component/Button";



function Navbar() {

const [isNavOpen, setIsNavOpen] = useState(false)

function handleNavbar() {
setIsNavOpen((prevNavbar) => !prevNavbar)
}

function closeNavbar() {
setIsNavOpen(false)

}


    return (
        <div className="flex w-full justify-center">
        <nav className="relative flex items-center mt-4 mb-30 px-8 py-8 w-[90%] justify-between bg-boxBgColor border border-borderColor max-w-full text-boxText rounded-full md:w-[60%]">
<a onClick={closeNavbar} href="#home" className="font-script text-2xl text-white">Travelle<span className="font-body text-primary text-3xl">.</span></a>


{/* Desktop view */}
<ul className="hidden gap-6 md:flex">

<li className="hover:text-primary"><a href="#home">Home</a></li>
<li className="hover:text-primary"><a href="#about">About us</a></li>
<li className="hover:text-primary"><a href="#explore">Explore</a></li>
<li className="hover:text-primary"><a href="#services">Services</a></li>
<li className="hover:text-primary"><a href="#contact">Contact us</a></li>
</ul>


<Button className="hidden md:flex">Book Now</Button>     

        {/* Mobile view */}
<button onClick={handleNavbar}
type="button" className="tracking-widest md:hidden">
    {isNavOpen ? "X" : "|||"}
</button>
        
        {
isNavOpen && (
<ul className="absolute z-50 flex flex-col w-full px-6 py-19 items-end bg-boxBgColor border min-h-screen border-borderColor text-boxText rounded-4xl top-full mt-1 right-0 gap-6 md:hidden">

<li onClick={closeNavbar} className="hover:text-primary"><a href="#home">Home</a></li>
<li onClick={closeNavbar} className="hover:text-primary"><a href="#about">About us</a></li>
<li onClick={closeNavbar} className="hover:text-primary"><a href="#explore">Explore</a></li>
<li onClick={closeNavbar} className="hover:text-primary"><a href="#services">Services</a></li>
<li onClick={closeNavbar} className="hover:text-primary"><a href="#contact">Contact us</a></li>
<Button onClick={closeNavbar} className="md:flex">Book Now</Button>
</ul>

)
        }

        </nav>
 </div>
    )
}


export default Navbar