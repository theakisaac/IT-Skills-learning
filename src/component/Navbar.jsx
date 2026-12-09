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
        <nav className="relative flex items-center mt-4 px-8 py-5 w-[90%] justify-between bg-boxBgColor border border-borderColor max-w-full text-boxText rounded-full text-sm md:w-[80%] lg:[70%]">
<a onClick={closeNavbar} href="#home" className="font-script text-2xl text-white">Travelle<span className="font-body text-primary text-3xl">.</span></a>


{/* Desktop view */}
<ul className="hidden gap-6 md:gap-4 md:flex">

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
<ul className="absolute z-50 flex flex-col w-full px-6 py-20 items-end bg-boxBgColor border min-h-150 border-borderColor text-boxText rounded-4xl top-full mt-1 right-0 gap-6 md:hidden">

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