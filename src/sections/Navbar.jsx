import { useState } from "react";

function Navbar() {

    const [isNavOpen, setIsNavOpen] = useState(false);

    function handleClick() {
        setIsNavOpen(!isNavOpen)
    }

    return (
        <nav className="relative flex justify-between px-15 py-7 items-center bg-sky-950 text-white">
<a href="#home">Logo</a>

{/* Desktop View */}
<ul className="hidden gap-10 md:flex">
    <li><a href="#home">Home</a></li>
    <li><a href="#about">About us</a></li>
    <li><a href="#explore">Explore</a></li>
    <li><a href="#contact">Contact us</a></li>
    <button>Book us</button>
</ul>

<button type="button"
onClick={handleClick} className="md:hidden" >Menu</button>

{/* Mobile View */}

{isNavOpen && (
<ul md:hidden>
    <li><a href="#home">Home</a></li>
    <li><a href="#about">About us</a></li>
    <li><a href="#explore">Explore</a></li>
    <li><a href="#contact">Contact us</a></li>
    <button>Book us</button>
</ul>
)}
        </nav>
    )
}

export default Navbar;