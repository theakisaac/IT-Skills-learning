import Container from "./Container"
import { FaInstagram } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";


function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <section className="text-white/80 bg-secondary pt-14">
            <Container>
                
                <div className="grid gap-7 mb-10 text-xs md:grid-cols-4">

                    <div><a href="#home" className="font-script text-2xl text-white">Travelle<span className="font-body text-primary text-3xl">.</span></a>
 <p className="text-primary leading-tight mb-2">We are your trusted travel partner. We turn your travel dreams into reality.</p>

<ul className="flex gap-1">
    <a href="#"><li className="hover:text-primary/90"><FaInstagram /></li></a>
    <a href="#"><li className="hover:text-primary/90"><FaFacebookF /></li></a>
     <a href="#"><li className="hover:text-primary/90"><FaXTwitter /></li></a>
</ul>



 </div>
                    <ul className="flex flex-col gap-2">
                        <li className="font-bold text-primary">SERVICES</li>
                        <a href="#"><li className="hover:text-primary/90">Flight Booking</li></a>
                        <a href="#"><li className="hover:text-primary/90">Hotels & Shortlet</li></a>
                        <a href="#"><li className="hover:text-primary/90">Car Rental</li></a>
                        <a href="#"><li className="hover:text-primary/90">Airport Transfer</li></a>
                        <a href="#"><li className="hover:text-primary/90">Visa Services</li></a>
                        <a href="#"><li className="hover:text-primary/90">Travel Insurance</li></a>
                    </ul>

                    <ul className="flex flex-col gap-2">
                        <li className="font-bold text-primary">COMPANY</li>
                        <a href="#"><li className="hover:text-primary/90">About Us</li></a>
                        <a href="#"><li className="hover:text-primary/90">Trip Packages & E-Visa</li></a>
                        <a href="#"><li className="hover:text-primary/90">Contact</li></a>
                    </ul>

                    <ul className="flex flex-col gap-2">
                        <li className="font-bold text-primary">CONTACT</li>
                        <a href="#"><li className="hover:text-primary/90 leading-tight">Suite 100, Adebola House Rear Wing, 38 Opebi Rd, Ikeja, Lagos, Nigeria</li></a>
                        <a href="#"><li className="hover:text-primary/90">booking@travelle.com</li></a>
                        <a href="#"><li className="hover:text-primary/90">+234 906 452 5786</li></a>
                         <a href="#"><li className="hover:text-primary/90">+234 810 183 3248</li></a>
                    </ul>

 
 </div>
 
 <p className="flex text-xs mx-auto justify-center border-t text-white/80 border-primary/20 mt-16 p-4">© {currentYear} Travelle Travel Services. All rights reserved.</p>

            </Container>
    
        </section>
    )
}

export default Footer;