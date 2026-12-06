
function Navbar() {



    return (

        <nav>

        </nav>
    )
}


export default Navbar









































// import { useState } from "react";

// function Navbar() {
// const [isNavbarOpen, setIsNavbarOpen] = useState(false);

// function handleNavbar() {
//  setIsNavbarOpen((prevIsNavbarOpen) => !prevIsNavbarOpen)
// }

// function closeMenu() {
//      setIsNavbarOpen(false)

// }


// return (

//     <nav className="relative flex justify-between items-center py-5 px-6 bg-green-950 text-white">
// <a href="#home" onClick={closeMenu}>Logo</a>


//  {/* Desktop mode */}

//  <ul className="hidden gap-7 items-center md:flex">
//     <li><a href="#home">Home</a></li>
//     <li><a href="#about">About us</a></li>
//     <li><a href="#explore">Explore</a></li>
//     <li><a href="#contact">Contact</a></li>

//     <button type="button" className="rounded-md text-green-950 px-3 py-1 bg-green-200">Book now</button>
//  </ul>

//  {/* Mobile View */}
//  <button type="button" 
//  onClick={handleNavbar}
//  className="md:hidden">
//     {isNavbarOpen ? "Close" : "Menu"}
//  </button>

// {isNavbarOpen && (

// <ul className="absolute right-0 top-full z-50 bg-green-950 w-full flex flex-col gap-5 py-5 px-6 items-end md:hidden">
//     <li onClick={closeMenu}><a href="#home">Home</a></li>
//     <li onClick={closeMenu}><a href="#about">About us</a></li>
//     <li onClick={closeMenu}><a href="#explore">Explore</a></li>
//     <li onClick={closeMenu}><a href="#contact">Contact</a></li>

//     <button onClick={closeMenu} type="button" className="rounded-md text-green-950 px-3 py-1 bg-green-200">Book now</button>
//  </ul>


// )}
 

// </nav>
// )

// }

// export default Navbar


