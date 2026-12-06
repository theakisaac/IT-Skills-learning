import { useState } from "react";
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
        <nav className="relative flex items-center mt-4 mb-40 px-8 py-8 w-[90%] justify-between bg-boxBgColor border-2 border-borderColor max-w-full text-boxText rounded-full md:w-[60%]">
<a onClick={closeNavbar} href="#home" className="font-script text-2xl text-white">Travelle</a>


{/* Desktop view */}
<ul className="hidden gap-6 md:flex">

<li className="hover:text-primary"><a href="#home">Home</a></li>
<li className="hover:text-primary"><a href="#about">About us</a></li>
<li className="hover:text-primary"><a href="#explore">Explore</a></li>
<li className="hover:text-primary"><a href="#services">Services</a></li>
<li className="hover:text-primary"><a href="#contact">Contact us</a></li>
</ul>

<button type="button" className="hidden bg-primary hover:text-secondary hover:bg-cyan-200 text-secondary rounded-md px-3 py-1 md:flex">Book now</button>
        
        {/* Mobile view */}
<button onClick={handleNavbar}
type="button" className="tracking-widest md:hidden">
    {isNavOpen ? "X" : "|||"}
</button>
        
        {
isNavOpen && (
<ul className="absolute z-50 flex flex-col w-full px-6 py-10 items-end bg-boxBgColor border-2 border-borderColor text-boxText rounded-4xl top-full mt-0.2 mb-6 right-0 gap-6 md:hidden">

<li onClick={closeNavbar} className="hover:text-primary"><a href="#home">Home</a></li>
<li onClick={closeNavbar} className="hover:text-primary"><a href="#about">About us</a></li>
<li onClick={closeNavbar} className="hover:text-primary"><a href="#explore">Explore</a></li>
<li onClick={closeNavbar} className="hover:text-primary"><a href="#services">Services</a></li>
<li onClick={closeNavbar} className="hover:text-primary"><a href="#contact">Contact us</a></li>
<button onClick={closeNavbar} type="button" className="bg-primary hover:text-secondary hover:bg-cyan-200 text-secondary rounded-md px-3 py-1 md:flex">Book now</button>

</ul>

)
        }

        </nav>
 </div>
    )
}


export default Navbar