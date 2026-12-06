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
<div className="min-h-screen">
        <div className="flex w-full justify-center">
        <nav className="relative flex items-center mt-4 px-8 py-8 w-[90%] justify-between bg-teal-950 border-2 border-green-200 text-green-50 rounded-full md:w-[60%]">
<a onClick={closeNavbar} href="#home">Logo</a>


{/* Desktop view */}
<ul className="hidden gap-6 md:flex">

<li className="hover:text-green-300"><a href="#home">Home</a></li>
<li className="hover:text-green-300"><a href="#about">About us</a></li>
<li className="hover:text-green-300"><a href="#explore">Explore</a></li>
<li className="hover:text-green-300"><a href="#services">Services</a></li>
<li className="hover:text-green-300"><a href="#contact">Contact us</a></li>
</ul>

<button type="button" className="hidden bg-green-100 hover:text-green-200 hover:bg-green-900 text-green-800 rounded-md px-3 py-1 md:flex">Book now</button>
        
        {/* Mobile view */}
<button onClick={handleNavbar}
type="button" className="tracking-widest md:hidden">
    {isNavOpen ? "X" : "|||"}
</button>
        
        {
isNavOpen && (
<ul className="absolute z-50 flex flex-col w-full px-6 py-10 items-end bg-teal-950 border-2 border-green-200 text-green-50 rounded-4xl top-full mt-0.2 right-0 gap-6 md:hidden">

<li onClick={closeNavbar} className="hover:text-green-300"><a href="#home">Home</a></li>
<li onClick={closeNavbar} className="hover:text-green-300"><a href="#about">About us</a></li>
<li onClick={closeNavbar} className="hover:text-green-300"><a href="#explore">Explore</a></li>
<li onClick={closeNavbar} className="hover:text-green-300"><a href="#services">Services</a></li>
<li onClick={closeNavbar} className="hover:text-green-300"><a href="#contact">Contact us</a></li>
<button onClick={closeNavbar} type="button" className="bg-green-100 hover:text-green-200 hover:bg-green-900 text-green-800 rounded-md px-3 py-1 md:flex">Book now</button>

</ul>

)
        }

        </nav>
 </div>
 </div>
    )
}


export default Navbar